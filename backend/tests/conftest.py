import os
import sys
import tempfile
from pathlib import Path
import pytest

# Tests never read or alter the delivered application's database.
ROOT=Path(__file__).resolve().parents[2]
TEST_ROOT=Path(tempfile.mkdtemp(prefix='medai-tests-'))
os.environ['STORAGE_DIR']=str(TEST_ROOT/'data')
os.environ['DATABASE_URL']='sqlite:///'+str(TEST_ROOT/'data'/'test.db')
os.environ['MODEL_DIR']=str(TEST_ROOT/'models')
sys.path.insert(0,str(ROOT/'backend'))

@pytest.fixture(scope='session')
def client():
    from fastapi.testclient import TestClient
    from app.main import app
    with TestClient(app) as c:
        r=c.post('/api/auth/login',json={'username':'drsmith','password':'radiologist123'})
        assert r.status_code==200
        c.headers['Authorization']='Bearer '+r.json()['token']
        assert c.get('/api/patients').json()['total'] == 0
        patient = c.post('/api/patients', json={
            'patient_id': 'QA-FIXTURE', 'name': 'SYNTHETIC TEST SUBJECT', 'age': 0, 'sex': 'Unknown'
        })
        assert patient.status_code == 201
        assert patient.json()['id'] == 1
        yield c

@pytest.fixture
def settings(tmp_path):
    from app.config import Settings
    root=tmp_path/'store'; root.mkdir()
    return Settings(storage_dir=root,model_dir=tmp_path/'models',max_volume_voxels=20_000_000)
