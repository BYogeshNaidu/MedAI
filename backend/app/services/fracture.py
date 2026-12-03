from pathlib import Path
import numpy as np
from PIL import Image, ImageOps
from .files import extension

def prepare(inputs: list[Path], output: Path, options: dict, settings):
    path = inputs[0]
    meta = {}
    warnings = ["The fracture module expects a single extremity/limb radiograph. Suitability is not automatically guaranteed."]
    
    ext = extension(path.name)
    if ext in {".dcm", ".dicom"}:
        import pydicom
        from pydicom.pixels import apply_modality_lut, apply_voi_lut
        try:
            ds = pydicom.dcmread(path)
            if int(ds.get("NumberOfFrames", 1)) != 1 or int(ds.get("SamplesPerPixel", 1)) != 1:
                raise ValueError("Only single-frame monochrome DICOM images are supported")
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
                modality=str(ds.get("Modality", "CR")),
                body_part=str(ds.get("BodyPartExamined", "Unknown")),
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
                    warnings.append("High-bit-depth image was normalized to 8-bit for viewing.")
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

def infer(arr: np.ndarray, result: dict, model, info: dict, output: Path, settings, demo_mode: bool = False):
    relative = output.relative_to(settings.storage_dir).as_posix()

    if model is None:
        result["inference_executed"] = False
        result["model"] = {
            "name": "Fracture Localization Model",
            "status": "UNAVAILABLE",
            "version": "None configured"
        }
        result["predictions"] = []
        result["measurements"] = {}
        result["warnings"].append(
            "FRACTURE LOCALIZATION MODEL UNAVAILABLE: The image was successfully uploaded and validated, "
            "but no verified fracture localization model is currently configured for inference. "
            "No fracture prediction, bounding box, or measurement has been generated."
        )
        result["model_error"] = "No verified fracture inference model configured"
        return

    # Each declared adapter has its own exact training/export preprocessing.
    from PIL import ImageDraw
    adapter = info.get("adapter")
    size = info.get("input_size", 512)
    if not isinstance(size, int) or not 64 <= size <= 1024:
        raise ValueError("Invalid fracture model input_size")
    image = Image.fromarray(arr.astype(np.uint8)).convert("RGB")
    if adapter == "yolov7_graz_onnx_v1":
        import cv2
        pixels = cv2.resize(np.asarray(image), (640, 640), interpolation=cv2.INTER_LINEAR)
        tensor = np.ascontiguousarray(pixels.transpose(2, 0, 1)[None], dtype=np.float32) / 255.0
        raw = model.run([model.get_outputs()[0].name], {model.get_inputs()[0].name: tensor})[0]
        if raw.ndim != 2 or raw.shape[1] < 6:
            raise ValueError("Invalid ONNX detector output shape")
        boxes, scores, labels = raw[:, :4], raw[:, 4], raw[:, 5]
        result["warnings"].append("This research detector was trained on pediatric wrist trauma radiographs (GRAZPEDWRI-DX). Other body regions and adult images are outside its validated training domain.")
    elif adapter == "torchscript_boxes_v1":
        import torch
        tensor = torch.from_numpy(np.asarray(image.resize((size, size))).copy()).permute(2, 0, 1).float()[None] / 255
        with torch.inference_mode():
            output_tensor = model(tensor.to(info.get("device", "cpu")))
        if isinstance(output_tensor, list):
            output_tensor = output_tensor[0]
        boxes = output_tensor["boxes"].detach().cpu().numpy()
        scores = output_tensor["scores"].detach().cpu().numpy()
        labels = output_tensor["labels"].detach().cpu().numpy()
    else:
        raise ValueError("Fracture checkpoint requires a supported detector adapter")
    if boxes.shape != (len(scores), 4) or len(labels) != len(scores) or not np.isfinite(boxes).all() or not np.isfinite(scores).all() or np.any((scores < 0) | (scores > 1)):
        raise ValueError("Invalid fracture detector outputs")
    threshold = info.get("threshold")
    if not isinstance(threshold, (float, int)) or not 0 < threshold < 1:
        raise ValueError("Detector-specific threshold must be supplied in manifest")
    classes = info.get("classes", [])
    annotated = image.copy()
    draw = ImageDraw.Draw(annotated)
    predictions = []
    for box, score, label in zip(boxes, scores, labels):
        if not np.isfinite(label) or label != int(label):
            raise ValueError("Invalid detector class label")
        if score < threshold:
            continue
        if int(label) < 0 or int(label) >= len(classes):
            raise ValueError("Detector label is absent from manifest classes")
        if classes[int(label)] == "text":
            continue  # Acquisition markers are not a medical finding.
        box = box * np.array([image.width, image.height, image.width, image.height]) / size
        box[[0, 2]] = np.clip(box[[0, 2]], 0, image.width - 1)
        box[[1, 3]] = np.clip(box[[1, 3]], 0, image.height - 1)
        if box[2] <= box[0] or box[3] <= box[1]:
            raise ValueError("Detector returned invalid box geometry")
        predictions.append({"label": classes[int(label)], "confidence": float(score), "box_xyxy": box.tolist()})
        draw.rectangle(box.tolist(), outline="#f45566", width=max(2, image.width//250))
        draw.text((box[0]+3, max(2, box[1]-14)), f"{classes[int(label)]} {score:.2f}", fill="#ff7584")
    if predictions:
        annotated.save(output / "overlay.png")
        result["assets"]["overlay"] = relative + "/overlay.png"
    result["predictions"] = predictions
    result["inference_executed"] = True
    result["model"] = {k: info[k] for k in ["name", "version", "source", "license", "sha256", "adapter"] if k in info}
    result["model"]["status"] = "COMPLETED"
    result["warnings"].append("Detector boxes are localization outputs, not segmentation or physical lesion measurements.")
