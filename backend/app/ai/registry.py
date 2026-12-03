import importlib
import importlib.metadata
import json
import threading
from pathlib import Path
from ..services.files import digest

class ModelUnavailable(RuntimeError):
    pass

NAMES = {
    "fracture": "YOLOv7 Pediatric Wrist Detector (ONNX)",
    "chest_xray": "TorchXRayVision DenseNet121 · All Datasets",
    "mri": "MONAI SegResNet 3D Brain Tumor Segmentation"
}

PACKAGES = {
    "torch": "torch",
    "torchvision": "torchvision",
    "torchxrayvision": "torchxrayvision",
    "monai": "monai",
    "nibabel": "nibabel",
    "pydicom": "pydicom",
    "onnxruntime": "onnxruntime"
}

class ModelRegistry:
    def __init__(self, settings):
        self.settings = settings
        self.loaded = {}
        self.errors = {}
        self.lock = threading.RLock()

    def manifest(self, kind: str):
        path = self.settings.model_dir / kind / "manifest.json"
        if not path.is_file():
            raise ModelUnavailable(f"{kind.upper()} model not installed. Checkpoint not found in models/{kind}.")
        data = json.loads(path.read_text())
        required = {"name", "version", "source", "license", "weights_file", "sha256"}
        if required - data.keys():
            raise ModelUnavailable("Model manifest is missing required keys.")
        weights = (path.parent / data["weights_file"]).resolve()
        if not weights.is_relative_to(path.parent.resolve()):
            raise ModelUnavailable("Model weights must be inside the model directory")
        if not weights.is_file():
            raise ModelUnavailable("Model weights file is missing from models directory.")
        return data, weights

    def get(self, kind: str):
        with self.lock:
            try:
                manifest, weights = self.manifest(kind)
                stamp = (digest(weights), json.dumps(manifest, sort_keys=True))
                if stamp[0] != manifest["sha256"]:
                    raise ModelUnavailable("Model checksum mismatch. Inference disabled for safety.")
            except Exception as exc:
                self.loaded.pop(kind, None)
                self.errors[kind] = str(exc)
                raise ModelUnavailable(str(exc)) from exc

            if kind in self.loaded and self.loaded[kind][2] == stamp:
                return self.loaded[kind][0], self.loaded[kind][1]

            try:
                import torch
                torch.set_num_threads(self.settings.torch_threads)
                device = "cuda" if torch.cuda.is_available() and not self.settings.force_cpu else "cpu"
                adapter = manifest.get("adapter")

                if kind == "fracture" and adapter == "yolov7_graz_onnx_v1":
                    import onnxruntime as ort
                    import onnx
                    graph = onnx.load(str(weights), load_external_data=False)
                    if any(t.data_location == onnx.TensorProto.EXTERNAL for t in graph.graph.initializer):
                        raise ModelUnavailable("External ONNX tensor files are not supported")
                    if any(n.domain not in {"", "ai.onnx"} for n in graph.graph.node):
                        raise ModelUnavailable("Custom ONNX operators are not permitted")
                    options = ort.SessionOptions()
                    options.intra_op_num_threads = self.settings.torch_threads
                    model = ort.InferenceSession(str(weights), sess_options=options, providers=["CPUExecutionProvider"])
                    shape = model.get_inputs()[0].shape
                    if len(shape) != 4 or shape[1] != 3 or any(isinstance(d, int) and d not in (0, expected) for d, expected in zip(shape, [1, 3, 640, 640])):
                        raise ModelUnavailable("Unexpected YOLOv7 input shape")
                    info = {**manifest, "device": "cpu", "loaded": True, "runtime_version": ort.__version__}
                    self.loaded[kind] = (model, info, stamp)
                    self.errors.pop(kind, None)
                    return model, info
                if kind == "chest_xray":
                    if manifest.get("adapter") != "torchxrayvision_densenet_v1":
                        raise ModelUnavailable("Unsupported chest model adapter")
                    from .chest_adapter import network
                    model = network()
                    model.load_state_dict(torch.load(weights, map_location="cpu", weights_only=True), strict=True)
                elif kind == "mri":
                    from ..services.segmentation import validate_contract
                    validate_contract(manifest)
                    from monai.networks.nets import SegResNet
                    config = manifest.get("network", {"spatial_dims": 3, "in_channels": 4, "out_channels": 3, "init_filters": 16})
                    model = SegResNet(**config)
                    state = torch.load(weights, map_location="cpu", weights_only=True)
                    model.load_state_dict(state.get("model", state), strict=True)
                elif kind == "fracture":
                    if manifest.get("adapter") != "torchscript_boxes_v1":
                        raise ModelUnavailable("Unsupported fracture detector adapter")
                    model = torch.jit.load(str(weights), map_location="cpu")
                else:
                    raise ValueError(f"Unknown model kind: {kind}")

                model = model.to(device).eval()
                info = {
                    **manifest,
                    "device": device,
                    "loaded": True,
                    "torch_version": torch.__version__
                }
                self.loaded[kind] = (model, info, stamp)
                self.errors.pop(kind, None)
                return model, info
            except Exception as exc:
                self.loaded.pop(kind, None)
                self.errors[kind] = f"{type(exc).__name__}: {exc}"
                raise ModelUnavailable(self.errors[kind]) from exc

    def verify(self, kind: str):
        try:
            _, info = self.get(kind)
            return {
                "kind": kind,
                **info,
                "status": "READY",
                "reason": "Checkpoint verified and model loaded into memory."
            }
        except Exception as exc:
            return {
                "kind": kind,
                "name": NAMES.get(kind, kind),
                "status": "UNAVAILABLE",
                "loaded": False,
                "reason": str(exc)
            }

    def status(self):
        packages = []
        for name, package in PACKAGES.items():
            try:
                version = importlib.metadata.version(package)
                packages.append({
                    "name": name,
                    "version": version,
                    "status": "READY",
                    "note": "Installed in local environment"
                })
            except importlib.metadata.PackageNotFoundError:
                packages.append({
                    "name": name,
                    "version": None,
                    "status": "UNAVAILABLE",
                    "note": "Package not installed in current environment"
                })
        
        models = []
        for kind, disp_name in NAMES.items():
            row = {"kind": kind, "name": disp_name, "status": "UNAVAILABLE", "loaded": False}
            try:
                manifest, weights = self.manifest(kind)
                row.update({k: manifest[k] for k in ["name", "version", "source", "license"] if k in manifest})
                with self.lock:
                    cached = self.loaded.get(kind)
                if cached:
                    row.update(status="READY", loaded=True, device=cached[1]["device"], sha256=cached[1]["sha256"], reason="Model ready in memory")
                else:
                    row["reason"] = self.errors.get(kind, "Weights file present; click Verify to load")
            except Exception as exc:
                row["reason"] = str(exc)
            models.append(row)

        return {"packages": packages, "models": models}
