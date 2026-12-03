"""Portable geometric fixtures; these are not patients or clinical predictions."""
from pathlib import Path
import zipfile
import numpy as np
import nibabel as nib
from pydicom.dataset import FileDataset, FileMetaDataset
from pydicom.uid import ExplicitVRLittleEndian, MRImageStorage, generate_uid


def dicom_fixture(root, slices=10, shape=(32,40), mutate=None, series_uid=None, study_uid=None):
    root.mkdir(parents=True, exist_ok=True)
    series_uid, study_uid = series_uid or generate_uid(), study_uid or generate_uid()
    frame = generate_uid()
    paths = []
    for index in range(slices):
        meta = FileMetaDataset()
        meta.MediaStorageSOPClassUID = MRImageStorage
        meta.MediaStorageSOPInstanceUID = generate_uid()
        meta.TransferSyntaxUID = ExplicitVRLittleEndian
        ds = FileDataset(str(root / f'{slices-index:04}.dcm'), {}, file_meta=meta, preamble=b'\0'*128)
        ds.SOPClassUID, ds.SOPInstanceUID = MRImageStorage, meta.MediaStorageSOPInstanceUID
        ds.SeriesInstanceUID, ds.StudyInstanceUID = series_uid, study_uid
        ds.FrameOfReferenceUID = frame
        ds.PatientName, ds.PatientID = 'SYNTHETIC^GEOMETRY', 'TEST-GEOMETRY'
        ds.Modality, ds.SeriesDescription, ds.StudyDescription = 'MR', 'T1 geometric test', 'SYNTHETIC SOFTWARE QA'
        ds.StudyDate = '20260925'
        ds.Rows, ds.Columns = shape
        ds.ImageOrientationPatient = [1,0,0,0,1,0]
        ds.ImagePositionPatient = [10,20,index*2.5]
        ds.PixelSpacing, ds.SliceThickness, ds.SpacingBetweenSlices = [.8,1.2], 2.5, 2.5
        ds.PhotometricInterpretation = 'MONOCHROME2'
        ds.SamplesPerPixel, ds.BitsAllocated, ds.BitsStored, ds.HighBit, ds.PixelRepresentation = 1,16,16,15,0
        ds.InstanceNumber = 100-index  # Intentionally opposite to spatial order.
        ds.RescaleSlope, ds.RescaleIntercept = 2, -100
        x,y = np.indices(shape)
        ds.PixelData = (index*100+x+y).astype(np.uint16).tobytes()
        if mutate:
            mutate(ds,index)
        path = root / f'{slices-index:04}.dcm'
        ds.save_as(path, enforce_file_format=True)
        paths.append(path)
    return paths


def nifti_fixture(path, shape=(48,56,40), affine=None, unit='mm'):
    x,y,z = np.indices(shape, dtype=np.float32)
    x=(x-shape[0]*.5)/(shape[0]*.4); y=(y-shape[1]*.5)/(shape[1]*.38); z=(z-shape[2]*.5)/(shape[2]*.4)
    r=x*x+y*y+z*z
    arr=np.where(r < 1, 80+35*np.cos(r*17)+10*x+15*y+25*z,0).astype(np.float32)
    # Geometric bars distinguish axes without resembling a clinical lesion.
    arr[(abs(x)<.08)&(abs(y)<.7)&(abs(z)<.7)]=180
    image=nib.Nifti1Image(arr, affine if affine is not None else np.diag([1.1,1.2,1.6,1]))
    image.header.set_xyzt_units(unit)
    nib.save(image,path)
    return image


def archive(paths, target):
    with zipfile.ZipFile(target,'w',zipfile.ZIP_DEFLATED) as z:
        for p in reversed(paths):
            z.write(p, 'series/'+p.name)
    return target
