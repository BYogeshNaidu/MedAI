from pathlib import Path
import numpy as np
from PIL import Image, ImageOps
from .files import extension

SUPPORTED_PATHOLOGIES = [
    "Pneumonia", "Consolidation", "Infiltration", "Atelectasis",
    "Effusion", "Pneumothorax", "Cardiomegaly", "Nodule", "Mass",
    "Edema", "Emphysema", "Fibrosis", "Pleural_Thickening", "Hernia"
]

def prepare(inputs: list[Path], output: Path, options: dict, settings):
    path = inputs[0]
    meta = {}
    warnings = ["The model expects an adult frontal chest radiograph. Clinical suitability is not automatically confirmed."]
    
    ext = extension(path.name)
    if ext in {".dcm", ".dicom"}:
        import pydicom
        from pydicom.pixels import apply_modality_lut, apply_voi_lut
        try:
            ds = pydicom.dcmread(path)
            if int(ds.get("NumberOfFrames", 1)) != 1 or int(ds.get("SamplesPerPixel", 1)) != 1:
                raise ValueError("Only single-frame monochrome chest DICOM images are supported")
            if int(ds.Rows) * int(ds.Columns) > 36000000:
                raise ValueError("Image dimensions exceed the allowed limit")
            photo = str(ds.get("PhotometricInterpretation", ""))
            if photo not in {"MONOCHROME1", "MONOCHROME2"}:
                raise ValueError("Unsupported DICOM photometric interpretation")
            
            data = np.asarray(apply_voi_lut(apply_modality_lut(ds.pixel_array, ds), ds), dtype=np.float32)
            low, high = float(np.min(data)), float(np.max(data))
            if high <= low:
                raise ValueError("Image has no intensity variation")
            data = (data - low) / (high - low)
            if photo == "MONOCHROME1":
                data = 1.0 - data
            
            image = Image.fromarray(np.round(data * 255).astype(np.uint8))
            meta.update(
                format="DICOM",
                photometric_interpretation=photo,
                modality=str(ds.get("Modality", "DX")),
                view_position=str(ds.get("ViewPosition", "Unknown")),
                pixel_spacing=[float(v) for v in ds.PixelSpacing] if "PixelSpacing" in ds else None,
                windowing="VOI/Modality LUT applied"
            )
        except Exception as exc:
            raise ValueError(f"INVALID DICOM FILE: {exc}") from exc
    else:
        try:
            with Image.open(path) as src:
                if src.format not in {"PNG", "JPEG"} or src.width * src.height > 36000000:
                    raise ValueError("Only PNG/JPEG images within 36 megapixels are supported")
                src.verify()
            with Image.open(path) as src:
                meta["format"] = src.format
                src = ImageOps.exif_transpose(src)
                if src.mode in {"I", "I;16", "F"}:
                    arr = np.asarray(src, dtype=np.float32)
                    lo, hi = float(arr.min()), float(arr.max())
                    if hi <= lo:
                        raise ValueError("Image has no intensity variation")
                    image = Image.fromarray(np.round((arr - lo) / (hi - lo) * 255).astype(np.uint8))
                    warnings.append("High-bit-depth radiograph was normalized to 8-bit for analysis.")
                else:
                    image = src.convert("L")
        except Exception as exc:
            raise ValueError(f"INVALID IMAGE FILE: {exc}") from exc

    if min(image.size) < 64:
        raise ValueError("Image must be at least 64 × 64 pixels")
    
    arr = np.asarray(image, dtype=np.float32)
    if not np.isfinite(arr).all() or float(arr.std()) < 0.1:
        raise ValueError("Image is empty, constant or corrupted")
    
    image.save(output / "original.png")
    np.save(output / "image.npy", arr, allow_pickle=False)
    meta.update(width=image.width, height=image.height)
    relative = output.relative_to(settings.storage_dir).as_posix()
    
    result = {
        "measurements": {},
        "metadata_json": meta,
        "assets": {"original": relative + "/original.png"},
        "warnings": warnings,
        "predictions": []
    }
    return result, arr

def infer(arr: np.ndarray, result: dict, model, info: dict, output: Path, target_class: str, settings, demo_mode: bool = False):
    from matplotlib import colormaps
    relative = output.relative_to(settings.storage_dir).as_posix()

    if model is None:
        result["inference_executed"] = False
        result["model"] = {
            "name": "TorchXRayVision Chest Classifier",
            "status": "UNAVAILABLE",
            "version": "None configured"
        }
        result["predictions"] = []
        result["measurements"] = {}
        result["warnings"].append(
            "CHEST X-RAY MODEL UNAVAILABLE: The image was validated, but no chest pathology model is loaded. "
            "No prediction scores or Grad-CAM heatmaps have been generated."
        )
        result["model_error"] = "No verified chest pathology model loaded"
        return

    # Real TorchXRayVision inference
    import torch
    import torch.nn.functional as F
    from ..ai.chest_adapter import PATHOLOGIES, preprocess, crop_bounds

    if info.get("adapter") != "torchxrayvision_densenet_v1":
        raise ValueError("Unsupported chest model adapter")
    classes = info.get("classes", [])
    if classes != PATHOLOGIES:
        raise ValueError("Checkpoint pathology order must match TorchXRayVision default_pathologies")
    result["model"] = {k: info[k] for k in ["name", "version", "source", "license", "sha256", "adapter"] if k in info}
    result["model"]["status"] = "COMPLETED"
    image = preprocess(arr)
    x = torch.from_numpy(image).float().unsqueeze(0).to(info["device"])

    with torch.enable_grad():
        model.zero_grad(set_to_none=True)
        features = model.features(x)
        features.retain_grad()
        pooled = F.adaptive_avg_pool2d(F.relu(features, inplace=False), 1).flatten(1)
        logits = model.classifier(pooled)
        scores = torch.sigmoid(logits)[0].detach().cpu().numpy()

        if len(scores) != len(classes) or not np.isfinite(scores).all():
            raise ValueError("Invalid pathology output tensor")
        target = classes.index(target_class) if target_class in classes else int(np.argmax(scores))
        
        result["predictions"] = [{"label": label, "score": float(score)} for label, score in zip(classes, scores)]
        result["inference_executed"] = True

        try:
            logits[0, target].backward()
            weights = features.grad.mean(dim=(2, 3), keepdim=True)
            cam = torch.relu((weights * features).sum(dim=1))[0].detach().cpu().numpy()
            max_val = float(cam.max())
            if max_val > 1e-12:
                cam /= max_val
                h, w = arr.shape
                top, left, side = crop_bounds(arr.shape)
                patch = np.asarray(Image.fromarray(cam).resize((side, side), Image.Resampling.BILINEAR))
                full = np.zeros((h, w), np.float32)
                full[top:top + side, left:left + side] = patch
                
                rgba = np.round(colormaps["jet"](full) * 255).astype(np.uint8)
                rgba[:, :, 3] = 0
                rgba[top:top + side, left:left + side, 3] = np.round(patch * 210).astype(np.uint8)
                
                heatmap = Image.fromarray(rgba)
                heatmap.save(output / "heatmap.png")
                
                base = Image.fromarray(arr.astype(np.uint8)).convert("RGBA")
                Image.alpha_composite(base, heatmap).convert("RGB").save(output / "overlay.png")
                
                result["assets"].update({
                    "heatmap": relative + "/heatmap.png",
                    "overlay": relative + "/overlay.png"
                })
                result["metadata_json"].update(gradcam_class=classes[target])
        except Exception as exc:
            result["warnings"].append(f"Grad-CAM generation error: {exc}")
        finally:
            model.zero_grad(set_to_none=True)

    result["warnings"].append("Model scores represent model activation probabilities, not calibrated clinical diagnosis.")
    result["measurements"] = {
        "note": "Quantitative lesion measurement unavailable without segmented lesion boundaries."
    }
