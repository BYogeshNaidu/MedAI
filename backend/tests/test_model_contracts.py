"""Adapter boundary checks; fixture tensors here are test data only."""
import copy
import json
from pathlib import Path
from types import SimpleNamespace
import numpy as np
import pytest
from app.ai.registry import ModelRegistry, ModelUnavailable
from app.services.fracture import infer
from app.services.segmentation import validate_contract
from app.services import mri

ROOT = Path(__file__).resolve().parents[2]

@pytest.mark.parametrize('field,value', [
    ('threshold', .3), ('output_channels', ['whole_tumor', 'tumor_core', 'enhancing_tumor']),
    ('overlap', 0), ('roi_size', [95, 96, 96]),
])
def test_mri_rejects_incompatible_output_contract(field, value):
    info = json.loads((ROOT/'models/mri/manifest.json').read_text())
    validate_contract(info)
    info[field] = value
    with pytest.raises(ValueError): validate_contract(info)

def test_mri_requires_publisher_channel_order():
    info = json.loads((ROOT/'models/mri/manifest.json').read_text())
    info['preprocessing']['modalities'] = ['t1','t1ce','t2','flair']
    with pytest.raises(ValueError, match='channel order'): validate_contract(info)

def test_corrupt_checkpoint_never_loaded(settings):
    folder = settings.model_dir/'fracture'; folder.mkdir(parents=True)
    info = json.loads((ROOT/'models/fracture/manifest.json').read_text())
    (folder/'manifest.json').write_text(json.dumps(info))
    (folder/info['weights_file']).write_bytes(b'corrupt checkpoint fixture')
    registry = ModelRegistry(settings)
    with pytest.raises(ModelUnavailable, match='checksum mismatch'): registry.get('fracture')
    assert not registry.loaded

class DetectorFixture:
    def get_inputs(self): return [SimpleNamespace(name='images')]
    def get_outputs(self): return [SimpleNamespace(name='detections')]
    def run(self, names, feed):
        assert feed['images'].shape == (1,3,640,640)
        return [np.array([[64,64,320,320,.8,3], [50,50,100,100,.9,8], [1,1,20,20,.1,3]], dtype=np.float32)]

def test_fracture_maps_real_coordinates_and_ignores_text(settings):
    info = json.loads((ROOT/'models/fracture/manifest.json').read_text())
    output = settings.storage_dir/'output'; output.mkdir()
    result = {'assets': {}, 'warnings': [], 'measurements': {}}
    infer(np.ones((320,128), np.float32)*100, result, DetectorFixture(), info, output, settings)
    assert result['inference_executed'] and len(result['predictions']) == 1
    assert result['predictions'][0]['label'] == 'fracture'
    assert result['predictions'][0]['box_xyxy'] == pytest.approx([12.8,32,64,160])
    assert result['measurements'] == {}  # Boxes cannot imply physical lesion dimensions.
    assert (output/'overlay.png').is_file()

@pytest.mark.parametrize('channels,reason', [(['t1'], 'Missing required modalities'), (['t1','t1ce','t2','flair'], 'Confirm skull-stripped')])
def test_mri_incomplete_inputs_are_not_model_errors(settings, channels, reason):
    result = {'assets': {}, 'warnings': [], 'metadata_json': {}, 'inference_executed': False, 'predictions': [], 'measurements': {}}
    context = {'native_paths': {channel: 'unused' for channel in channels}, 'options': {'preprocessed_confirmed': False}}
    mri.infer(context, result, object(), {'name': 'Installed model'}, settings.storage_dir, settings)
    assert result['model']['status'] == 'INPUT_REQUIRED'
    assert reason in result['model_error']
    assert not result['inference_executed'] and result['predictions'] == [] and result['assets'] == {}
    assert result['metadata_json']['missing_modalities'] == [m for m in mri.MODALITIES if m not in channels]
