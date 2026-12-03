import io
import json
from pathlib import Path
import numpy as np
import nibabel as nib
import pytest
from PIL import Image
from app.services import mri
from app.services.files import safe_extract
from fixtures import dicom_fixture, nifti_fixture, archive

@pytest.mark.parametrize('count',[1,10,40,160])
def test_slice_count_and_physical_order(tmp_path,settings,count):
    paths=dicom_fixture(tmp_path/'dicom',count)
    output=settings.storage_dir/'processed'/'study';output.mkdir(parents=True)
    inventory=mri.inspect(paths,output,settings)
    item=inventory['series'][0]
    if count==1:
        assert not item['valid'] and 'at least' in item['error']
        return
    assert item['valid'] and item['slices']==count
    private=json.loads((output/'inventory.json').read_text())['series'][0]
    vol=mri.read_series(private,settings)
    assert vol.get_fdata()[0,0,0]==-100
    assert vol.get_fdata()[0,0,-1]==(count-1)*200-100
    assert nib.affines.voxel_sizes(vol.affine)==pytest.approx([.8,1.2,2.5])
    # Rows move along LPS Y; columns along LPS X. LPS converted to RAS.
    assert vol.affine[:3,0]==pytest.approx([0,-.8,0])
    assert vol.affine[:3,1]==pytest.approx([-1.2,0,0])

@pytest.mark.parametrize('mutation,reason',[
    (lambda d,i: setattr(d,'ImageOrientationPatient',[0,1,0,1,0,0]) if i==4 else None,'orientation'),
    (lambda d,i: setattr(d,'PixelSpacing',[.8,1.5]) if i==4 else None,'spacing'),
    (lambda d,i: d.__delitem__('ImagePositionPatient') if i==4 else None,'Missing'),
    (lambda d,i: setattr(d,'ImagePositionPatient',[10,20,7.5]) if i==4 else None,'Duplicate'),
    (lambda d,i: setattr(d,'ImagePositionPatient',[10,20,100]) if i==9 else None,'Irregular'),
    (lambda d,i: setattr(d,'Rows',33) if i==4 else None,'dimensions'),
    (lambda d,i: setattr(d,'Modality','CT'),'not MR'),
    (lambda d,i: d.__delitem__('PixelSpacing'),'Missing'),
    (lambda d,i: setattr(d,'NumberOfFrames',10),'multiframe'),
])
def test_inconsistent_series_rejected(tmp_path,settings,mutation,reason):
    paths=dicom_fixture(tmp_path/'dicom',mutate=mutation)
    output=settings.storage_dir/'study';output.mkdir()
    item=mri.inspect(paths,output,settings)['series'][0]
    assert not item['valid'] and reason.lower() in item['error'].lower()


def test_invalid_dicom_and_zip_traversal(tmp_path,settings):
    import zipfile
    bad=tmp_path/'bad.dcm';bad.write_bytes(b'not dicom')
    assert not mri.inspect([bad],settings.storage_dir/'study',settings)['series'][0]['valid']
    z=tmp_path/'escape.zip'
    with zipfile.ZipFile(z,'w') as f:f.writestr('../escape.txt','no')
    with pytest.raises(ValueError,match='traversal'):safe_extract(z,tmp_path/'extracted',1000)
    assert not (tmp_path/'escape.txt').exists()


def test_reconstruct_oblique_and_all_planes(tmp_path,settings):
    theta=.25
    affine=np.array([[np.cos(theta),-np.sin(theta),0,10],[np.sin(theta),np.cos(theta),0,-20],[0,0,2,5],[0,0,0,1]])
    source=tmp_path/'unknown_sequence.nii.gz';image=nifti_fixture(source,affine=affine)
    output=settings.storage_dir/'study';output.mkdir()
    inv=mri.inspect([source],output,settings)
    sid=inv['series'][0]['id']
    result,context=mri.prepare([source],output,{'series_ids':[sid]},settings)
    assert result['metadata_json']['default_modality']==sid  # Never guess FLAIR.
    meta=result['metadata_json']['modalities'][sid]
    assert np.asarray(meta['affine'])[:3,:3]==pytest.approx(np.diag(meta['spacing']))
    view=np.load(output/f'view_{sid}.npy')
    for plane,axis in [('axial',2),('coronal',1),('sagittal',0)]:
        idx=view.shape[axis]//2
        png=mri.slice_png(settings.storage_dir,result['assets'],sid,plane,idx)
        actual=np.asarray(Image.open(io.BytesIO(png)))[:,:,0]
        assert np.array_equal(actual,np.rot90(np.take(view,idx,axis=axis)))
    assert all(0<=i<view.shape[2] for i in result['metadata_json']['filmstrip'])
    with pytest.raises(ValueError,match='out of range'):mri.slice_png(settings.storage_dir,result['assets'],sid,'axial',9999)
    mri.infer(context,result,None,{},output,settings,demo_mode=True)
    assert result['predictions']==[] and result['measurements']=={} and not result['inference_executed']
    assert 'segmentation_view' not in result['assets']
    assert result['metadata_json']['missing_modalities']==mri.MODALITIES

@pytest.mark.parametrize('unit,factor',[('mm',1),('meter',1000),('micron',.001),('unknown',None)])
def test_measurements_follow_voxel_geometry(unit,factor):
    mask=np.zeros((10,10,10),np.uint8);mask[1:3,2:5,4:8]=4
    affine=np.diag([2.,3.,4.,1.])
    values=mri.tumour_volumes(mask,affine,unit)
    assert values['whole_tumour_voxel_count']==24
    if factor:
        assert values['whole_tumour_volume_cm3']==pytest.approx(round(24*24*factor**3/1000,4))
        assert values['bounding_dimensions_mm']==pytest.approx(np.array([4,9,16])*factor)
    else:assert 'whole_tumour_volume_cm3' not in values


def test_multi_series_and_bounds(tmp_path,settings):
    paths=dicom_fixture(tmp_path/'a',10)+dicom_fixture(tmp_path/'b',12)
    output=settings.storage_dir/'study';output.mkdir()
    inventory=mri.inspect(paths,output,settings)
    assert len(inventory['series'])==2
    with pytest.raises(ValueError,match='different studies'):
        mri.prepare(paths,output,{'series_ids':[x['id'] for x in inventory['series']]},settings)
    settings.max_volume_voxels=1000
    source=tmp_path/'big.nii';nifti_fixture(source)
    assert not mri.inspect([source],settings.storage_dir/'bounds',settings)['series'][0]['valid']


def test_nifti_invalid_4d_constant_and_missing_transform(tmp_path,settings):
    for name,image in [('four',nib.Nifti1Image(np.ones((8,8,8,2)),np.eye(4))),('flat',nib.Nifti1Image(np.ones((8,8,8)),np.eye(4)))]:
        with pytest.raises(ValueError):mri.validate_volume(image,settings)
    img=nib.Nifti1Image(np.ones((8,8,8)),np.eye(4));img.header['sform_code']=0;img.header['qform_code']=0
    with pytest.raises(ValueError,match='coded spatial'):mri.volume_header(img,settings)
