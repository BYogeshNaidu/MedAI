import hashlib
import os
import zipfile
import shutil
from pathlib import Path
from fastapi import UploadFile

def digest(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        while chunk := f.read(65536):
            h.update(chunk)
    return h.hexdigest()

def extension(name: str) -> str:
    name = name.lower()
    if name.endswith(".nii.gz"):
        return ".nii.gz"
    return Path(name).suffix.lower()

def owned_path(root: Path, relative: str | Path) -> Path:
    target = (root / relative).resolve()
    if not target.is_relative_to(root.resolve()):
        raise ValueError("Invalid path: potential directory traversal detected")
    return target

def safe_extract(zip_path: Path, output_dir: Path, max_bytes: int, max_files: int = 5000) -> list[Path]:
    output_dir.mkdir(parents=True, exist_ok=True)
    extracted = []
    total_size = 0
    seen = set()
    with zipfile.ZipFile(zip_path, "r") as zf:
        for member in zf.infolist():
            if len(extracted) >= max_files:
                raise ValueError(f"Archive exceeds maximum file count ({max_files})")
            dest = owned_path(output_dir, member.filename)
            if dest in seen or member.flag_bits & 1 or (member.external_attr >> 16) & 0o170000 == 0o120000:
                raise ValueError("Archive contains duplicate, encrypted or symbolic-link entries")
            seen.add(dest)
            if member.is_dir():
                dest.mkdir(parents=True, exist_ok=True)
                continue
            total_size += member.file_size
            if total_size > max_bytes:
                raise ValueError("Extracted archive exceeds uncompressed size limit")
            dest.parent.mkdir(parents=True, exist_ok=True)
            with zf.open(member) as src, open(dest, "wb") as dst:
                written = 0
                while chunk := src.read(65536):
                    written += len(chunk)
                    if written > member.file_size:
                        raise ValueError("Archive entry exceeds declared size")
                    dst.write(chunk)
            extracted.append(dest)
    return extracted

async def save_uploads(files: list[UploadFile], target_dir: Path, kind: str, max_bytes: int) -> list[dict]:
    allowed = {".png", ".jpg", ".jpeg", ".dcm", ".dicom"} if kind != "mri" else {".zip", ".nii", ".nii.gz", ".dcm", ".dicom", ""}
    if not files or len(files) > 1000:
        raise ValueError("Select between 1 and 1000 files for one study")
    for upload in files:
        if extension(upload.filename or "") not in allowed:
            raise ValueError("Unsupported file type for this imaging module")
    target_dir.mkdir(parents=True, exist_ok=True)
    records = []
    total_bytes = 0
    for upload in files:
        safe_name = Path((upload.filename or "upload").replace("\\", "/")).name
        if safe_name in {".", "..", ""} or ":" in safe_name:
            raise ValueError("Invalid upload filename")
        dest = target_dir / safe_name
        counter = 1
        while dest.exists():
            dest = target_dir / f"{dest.stem}_{counter}{dest.suffix}"
            counter += 1
        
        hasher = hashlib.sha256()
        size = 0
        with open(dest, "wb") as f:
            while chunk := await upload.read(65536):
                size += len(chunk)
                total_bytes += len(chunk)
                if total_bytes > max_bytes:
                    raise ValueError(f"Upload exceeds maximum allowed size ({max_bytes // 1024**2} MB)")
                hasher.update(chunk)
                f.write(chunk)
        
        records.append({
            "name": dest.name,
            "original_name": upload.filename,
            "size": size,
            "sha256": hasher.hexdigest(),
            "extension": extension(dest.name),
            "path": str(dest)
        })
    return records
