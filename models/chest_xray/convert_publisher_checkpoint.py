from pathlib import Path
import torch,torchxrayvision as xrv,json,hashlib,shutil
folder=Path(__file__).resolve().parent
allowed=[xrv.models.DenseNet,xrv.models._DenseBlock,xrv.models._DenseLayer,xrv.models._Transition,torch.nn.ReLU,torch.nn.BatchNorm2d,torch.nn.Sequential,torch.nn.Conv2d,torch.nn.Linear,torch.nn.AvgPool2d,torch.nn.MaxPool2d]
# The publisher used legacy module serialization. Restrict every pickle global.
import pickle,types,collections
allowed_objects = allowed + [collections.OrderedDict,torch.FloatStorage,torch.LongStorage,torch._utils._rebuild_parameter,torch._utils._rebuild_tensor_v2]
allowed_map = {(obj.__module__, obj.__name__):obj for obj in allowed_objects}
allowed_map.update({('torch','FloatStorage'):torch.FloatStorage,('torch','LongStorage'):torch.LongStorage})
class RestrictedUnpickler(pickle.Unpickler):
 def find_class(self,module,name):
  if (module,name) not in allowed_map:
   raise pickle.UnpicklingError('Unapproved checkpoint global: '+module+'.'+name)
  return allowed_map[(module,name)]
def restricted_load(file,**kwargs):return RestrictedUnpickler(file,**kwargs).load()
restricted_pickle=types.SimpleNamespace(Unpickler=RestrictedUnpickler,load=restricted_load,__name__='restricted_model_pickle')
assert hashlib.file_digest((folder/'model.pt').open('rb'),'sha256').hexdigest()=='56524913dd16a906422e8d8b66a7a5c46be1d82eb7ac012d8103776f1aa68899'
model=torch.load(folder/'model.pt',map_location='cpu',weights_only=False,pickle_module=restricted_pickle)
state=model.state_dict();assert len(state)>100
out=folder/'model-state.pt';torch.save(state,out)
m=json.loads((folder/'manifest.json').read_text());m.update(source_sha256='56524913dd16a906422e8d8b66a7a5c46be1d82eb7ac012d8103776f1aa68899',weights_file=out.name,sha256=hashlib.file_digest(out.open('rb'),'sha256').hexdigest(),conversion='Legacy loader with restricted pickle globals and pinned publisher SHA-256; exported tensor-only state dictionary')
(folder/'manifest.json').write_text(json.dumps(m,indent=2),encoding='utf-8')
