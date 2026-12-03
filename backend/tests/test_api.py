import io
import json
import time
from PIL import Image
import pytest
from fixtures import dicom_fixture, archive, nifti_fixture


def wait(client,identifier):
    for _ in range(150):
        data=client.get('/api/examinations/'+identifier).json()
        if data['status'] not in ['UPLOADED','PROCESSING','QUEUED']:return data
        time.sleep(.1)
    pytest.fail('Processing did not settle: '+str(data))


def test_login_dashboard_and_patient_persistence(client):
    assert client.get('/api/health').status_code==200
    assert client.post('/api/auth/login',json={'username':'nobody','password':'wrong'}).status_code==401
    assert client.get('/api/auth/me').json()['user']['username']=='drsmith'
    patient=client.post('/api/patients',json={'patient_id':'QA-100','name':'SYNTHETIC QA SUBJECT','age':0,'sex':'Unknown'})
    assert patient.status_code==201
    assert client.get('/api/patients/'+str(patient.json()['id'])).json()['name']=='SYNTHETIC QA SUBJECT'
    assert set(client.get('/api/dashboard').json()['counts'])=={'fracture','chest_xray','mri'}
    assert {m['status'] for m in client.get('/api/models').json()['models']}=={'UNAVAILABLE'}

@pytest.mark.parametrize('kind',['fracture','chest_xray'])
def test_radiograph_missing_model_never_fabricates(client,kind):
    with io.BytesIO() as fixture:
        Image.linear_gradient("L").save(fixture, format="PNG")
        response = client.post(
            "/api/examinations",
            data={"patient_id": 1, "kind": kind, "options": '{"synthetic_test": true}'},
            files={"files": ("SYNTHETIC-gradient.png", fixture.getvalue(), "image/png")},
        )
    assert response.status_code==201,response.text
    study=wait(client,response.json()['id']);assert study['status']=='COMPLETED',study.get('error')
    r=study['result'];assert not r['inference_executed'] and r['predictions']==[] and r['measurements']=={}
    assert r['model']['status']=='UNAVAILABLE' and set(r['assets'])=={'original'}
    assert 'path' not in study['files'][0]
    assert client.get(r['assets']['original']).headers['content-type']=='image/png'
    report=client.post('/api/examinations/'+study['id']+'/reports');assert report.status_code==201,report.text
    assert client.get('/api/reports/'+report.json()['id']+'/pdf').content.startswith(b'%PDF')
    preview='/api/reports/'+report.json()['id']
    assert 'Rendered from the stored PDF' in client.get(preview+'/preview').text
    assert client.get(preview+'/pages/0').content.startswith(b'\x89PNG\r\n\x1a\n')
    assert client.get(preview+'/pages/999').status_code==404


def test_mri_zip_review_reconstruction_report(client,tmp_path):
    source=archive(dicom_fixture(tmp_path/'dicom',10),tmp_path/'SYNTHETIC_GEOMETRY.zip')
    with source.open('rb') as f:
        response=client.post('/api/examinations',data={'patient_id':1,'kind':'mri','options':json.dumps({'synthetic_test':True})},files={'files':(source.name,f,'application/zip')})
    assert response.status_code==201,response.text
    identifier=response.json()['id'];review=wait(client,identifier)
    assert review['status']=='AWAITING_SELECTION',review
    series=review['result']['metadata_json']['series'][0]
    assert series['slices']==10 and series['valid'] and 'files' not in series
    assert not review['result']['inference_executed']
    assert client.post(f'/api/examinations/{identifier}/run',json={}).status_code==400
    response=client.post(f'/api/examinations/{identifier}/run',json={'series_ids':[series['id']],'modality_map':{series['id']:'t1'}})
    assert response.status_code==202,response.text
    study=wait(client,identifier);assert study['status']=='COMPLETED',study.get('error')
    r=study['result'];assert r['metadata_json']['reconstruction']=='READY'
    assert not r['inference_executed'] and not r['predictions'] and 'segmentation_view' not in r['assets']
    assert set(r['metadata_json']['missing_modalities'])=={'t1ce','t2','flair'}
    for plane in ['axial','coronal','sagittal']:
        response=client.get(f'/api/examinations/{identifier}/mri/slice?plane={plane}&modality=t1&index=2')
        assert response.status_code==200 and response.content[:8]==b'\x89PNG\r\n\x1a\n'
    report=client.post(f'/api/examinations/{identifier}/reports');assert report.status_code==201,report.text
    assert client.get('/api/reports/'+report.json()['id']+'/pdf').status_code==200
    # Defaults exclude explicitly tagged synthetic tests.
    assert identifier not in [s['id'] for s in client.get('/api/examinations').json()['items']]
    assert identifier in [s['id'] for s in client.get('/api/examinations?include_demo=true&kind=mri').json()['items']]


def test_upload_validation_and_no_synthetic_bypass(client):
    for kind in ['mri','fracture','chest_xray']:
        r=client.post('/api/examinations',data={'patient_id':1,'kind':kind,'options':'{"demo_mode":true}'},files={'files':('x.png',b'x','image/png')})
        assert r.status_code==400
    r=client.post('/api/examinations',data={'patient_id':1,'kind':'mri'},files={'files':('bad.exe',b'x')});assert r.status_code==400
    r=client.post('/api/examinations',data={'patient_id':1,'kind':'chest_xray'},files=[('files',('a.png',b'a')),('files',('b.png',b'b'))]);assert r.status_code==400
    r=client.post('/api/examinations',data={'patient_id':1,'kind':'mri'},files={'files':('invalid.dcm',b'not a dicom')});assert r.status_code==201
    study=wait(client,r.json()['id']);assert study['status']=='FAILED' and 'DICOM' in study['error']


def test_cancel_review_and_unknown_route(client,tmp_path):
    source=tmp_path/'SYNTHETIC.nii';nifti_fixture(source)
    with source.open('rb') as f:r=client.post('/api/examinations',data={'patient_id':1,'kind':'mri','options':'{"synthetic_test":true}'},files={'files':(source.name,f)})
    identifier=r.json()['id'];assert wait(client,identifier)['status']=='AWAITING_SELECTION'
    assert client.post(f'/api/examinations/{identifier}/cancel').status_code==200
    assert client.get(f'/api/examinations/{identifier}').json()['status']=='CANCELLED'
    assert client.get('/api/does-not-exist').status_code==404


def test_cookie_changes_require_csrf_but_reads_work(client):
    bearer=client.headers.pop('Authorization')
    try:
        identity=client.get('/api/auth/me')
        assert identity.status_code==200
        assert client.post('/api/models/mri/verify').status_code==403
        accepted=client.post('/api/models/mri/verify',headers={'X-CSRF-Token':identity.json()['csrf_token']})
        assert accepted.status_code==200 and accepted.json()['status']=='UNAVAILABLE'
    finally:
        client.headers['Authorization']=bearer
