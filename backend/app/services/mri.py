"""MRI inventory, geometry reconstruction and genuine optional segmentation.

All viewing coordinates are axis-aligned RAS. DICOM is decoded only after a
series is selected; inventories use headers only. No synthetic findings.
"""
import io
import json
import re
import shutil
import hashlib
from pathlib import Path
import numpy as np
import nibabel as nib
from nibabel.processing import resample_to_output, resample_from_to
from nibabel.spaces import vox2out_vox
from PIL import Image
from .files import safe_extract, extension, owned_path

MODALITIES = ["t1", "t1ce", "t2", "flair"]
MIN_SLICES = 3


def identify(text, options=None):
    text = str(text).lower().replace("\\", "/")
    for pattern, name in [(r"(?:^|[ /_.-])(t1ce|t1c|t1gd|t1\+c)(?:[ /_.-]|$)", "t1ce"),
                          (r"flair", "flair"), (r"(?:^|[ /_.-])t2(?:[ /_.-]|$)", "t2"),
                          (r"(?:^|[ /_.-])t1(?:[ /_.-]|$)", "t1")]:
        if re.search(pattern, text):
            return name
    return None


def fail(reason):
    raise ValueError("MRI SERIES VALIDATION FAILED: " + reason + ". Select a single consistent MR series or a valid 3D NIfTI volume.")


def vector(ds, key, length):
    if key not in ds:
        fail("Missing " + key)
    value = np.asarray(ds[key].value, dtype=float)
    if value.shape != (length,) or not np.isfinite(value).all():
        fail("Invalid " + key)
    return value


def volume_header(image, settings):
    shape = image.shape
    if len(shape) != 3 or min(shape) < MIN_SLICES:
        fail("At least three samples per spatial axis are required; 2D screenshots and 4D images are unsupported")
    if int(np.prod(shape, dtype=np.int64)) > settings.max_volume_voxels:
        fail("Volume exceeds configured voxel limit")
    affine = image.affine
    if affine is None or not np.isfinite(affine).all() or abs(np.linalg.det(affine[:3, :3])) < 1e-8:
        fail("Invalid spatial transform")
    if not int(image.header['sform_code']) and not int(image.header['qform_code']):
        fail("NIfTI has no coded spatial transform")
    if image.get_data_dtype().kind not in "iuf":
        fail("Unsupported voxel type")
    if np.any(nib.affines.voxel_sizes(affine) <= 0):
        fail("Invalid voxel spacing")


def validate_volume(image, settings):
    volume_header(image, settings)
    arr = image.get_fdata(dtype=np.float32, caching='unchanged')
    if not np.isfinite(arr).all() or np.ptp(arr) <= 0:
        fail("Invalid or constant voxel data")
    return arr


def dicom_geometry(items, settings):
    if len(items) < MIN_SLICES:
        fail(f"Found {len(items)} slice(s); at least {MIN_SLICES} are required")
    first = items[0][0]
    required = ['StudyInstanceUID', 'SeriesInstanceUID', 'SOPInstanceUID', 'Rows', 'Columns']
    for ds, _ in items:
        if any(not ds.get(k) for k in required):
            fail("Missing DICOM identifiers or matrix dimensions")
        if str(ds.get('Modality', '')) != 'MR':
            fail("Selected series is not MR")
        if int(ds.get('NumberOfFrames', 1)) != 1 or int(ds.get('SamplesPerPixel', 1)) != 1:
            fail("Enhanced/multiframe or color DICOM requires conversion to NIfTI")
        if str(ds.get('PhotometricInterpretation', '')) not in {'MONOCHROME1', 'MONOCHROME2'}:
            fail("Unsupported DICOM photometric interpretation")
    shape = (int(first.Rows), int(first.Columns), len(items))
    if min(shape) < 3 or np.prod(shape, dtype=np.int64) > settings.max_volume_voxels:
        fail("Invalid dimensions or configured voxel limit exceeded")
    iop = vector(first, 'ImageOrientationPatient', 6)
    spacing = vector(first, 'PixelSpacing', 2)
    if not np.allclose([np.linalg.norm(iop[:3]), np.linalg.norm(iop[3:]), np.dot(iop[:3], iop[3:])], [1, 1, 0], atol=1e-4):
        fail("Orientation vectors are not orthonormal")
    if np.any(spacing <= 0):
        fail("Pixel spacing must be positive")
    normal = np.cross(iop[:3], iop[3:])
    uids = set()
    for ds, _ in items:
        if (int(ds.Rows), int(ds.Columns)) != shape[:2]:
            fail("Inconsistent image dimensions")
        if not np.allclose(vector(ds, 'ImageOrientationPatient', 6), iop, atol=1e-4, rtol=0):
            fail("Inconsistent slice orientation detected")
        if not np.allclose(vector(ds, 'PixelSpacing', 2), spacing, atol=1e-4, rtol=1e-4):
            fail("Inconsistent pixel spacing detected")
        if str(ds.StudyInstanceUID) != str(first.StudyInstanceUID) or str(ds.SeriesInstanceUID) != str(first.SeriesInstanceUID):
            fail("Mixed study or series identifiers")
        for tag in ['PatientID', 'FrameOfReferenceUID', 'EchoNumbers', 'TemporalPositionIdentifier']:
            if str(ds.get(tag, '')) != str(first.get(tag, '')):
                fail("Inconsistent " + tag)
        if str(ds.SOPInstanceUID) in uids:
            fail("Duplicate SOPInstanceUID")
        uids.add(str(ds.SOPInstanceUID))
        vector(ds, 'ImagePositionPatient', 3)
    ordered = sorted(items, key=lambda item: float(vector(item[0], 'ImagePositionPatient', 3) @ normal))
    positions = np.asarray([vector(ds, 'ImagePositionPatient', 3) for ds, _ in ordered])
    gaps = np.diff(positions @ normal)
    if np.any(gaps < 1e-4):
        fail("Duplicate slice positions")
    delta = np.median(np.diff(positions, axis=0), axis=0)
    if not np.allclose(np.diff(positions, axis=0), delta, atol=max(0.01, float(np.median(gaps)) * 0.01), rtol=0):
        fail("Irregular slice spacing or missing slices")
    affine = np.eye(4)
    affine[:3, 0] = iop[3:] * spacing[0]
    affine[:3, 1] = iop[:3] * spacing[1]
    affine[:3, 2] = delta
    affine[:3, 3] = positions[0]
    affine = np.diag([-1, -1, 1, 1]) @ affine
    return ordered, affine


def inspect(inputs, output, settings):
    """Save private inventory; return patient-safe metadata without filesystem paths."""
    import pydicom
    output.mkdir(parents=True, exist_ok=True)
    expanded = []
    budget = settings.max_upload_mb * 1024**2
    for i, path in enumerate(inputs):
        if extension(path.name) == '.zip':
            paths = safe_extract(path, output / 'series' / str(i), budget, 5000 - len(expanded))
        else:
            paths = [path]
        budget -= sum(p.stat().st_size for p in paths)
        if budget < 0:
            fail("Expanded input exceeds upload limit")
        expanded.extend(paths)
    groups, entries, ignored = {}, [], 0
    for path in expanded:
        ext = extension(path.name)
        if ext in {'.nii', '.nii.gz'}:
            item = {'id': hashlib.sha256(str(path).encode()).hexdigest()[:16], 'format': 'NIfTI',
                    'name': path.name, 'files': [str(path)], 'file_count': 1, 'modality': 'Unknown',
                    'sequence': identify(path.name) or '', 'valid': False, 'warnings': []}
            try:
                img = nib.load(path)
                volume_header(img, settings)
                unit = img.header.get_xyzt_units()[0]
                if unit == 'unknown':
                    item['warnings'].append('Spatial unit is unspecified; physical measurements disabled.')
                item.update(valid=True, shape=list(img.shape), slices=int(img.shape[2]),
                            spacing=nib.affines.voxel_sizes(img.affine).round(5).tolist(), spatial_units=unit,
                            orientation=''.join(nib.aff2axcodes(img.affine)), affine=img.affine.tolist())
            except Exception as exc:
                item['error'] = str(exc) if isinstance(exc, ValueError) else 'NIfTI header could not be read'
            entries.append(item)
        elif ext in {'.dcm', '.dicom', ''}:
            try:
                ds = pydicom.dcmread(path, stop_before_pixels=True)
            except Exception:
                entries.append({'id': hashlib.sha256(str(path).encode()).hexdigest()[:16], 'format': 'DICOM',
                                'name': path.name, 'files': [str(path)], 'file_count': 1, 'valid': False,
                                'error': 'Invalid DICOM file', 'warnings': []})
                continue
            key = str(ds.get('SeriesInstanceUID', 'missing'))
            groups.setdefault(key, []).append((ds, path))
        else:
            ignored += 1
    for key, items in groups.items():
        first = items[0][0]
        item = {'id': hashlib.sha256(key.encode()).hexdigest()[:16], 'format': 'DICOM',
                'name': str(first.get('SeriesDescription', 'Unnamed MR series')),
                'files': [str(p) for _, p in items], 'file_count': len(items), 'slices': len(items),
                'modality': str(first.get('Modality', 'Unknown')), 'valid': False, 'warnings': [],
                'sequence': identify(str(first.get('SeriesDescription', '')) + ' ' + str(first.get('ProtocolName', ''))) or '',
                'study_uid': str(first.get('StudyInstanceUID', '')), 'series_uid': key,
                'study_name': str(first.get('StudyDescription', '')), 'study_date': str(first.get('StudyDate', '')),
                'acquisition': {k: str(first.get(k, '')) for k in ['Manufacturer', 'MagneticFieldStrength', 'RepetitionTime', 'EchoTime', 'SliceThickness', 'SpacingBetweenSlices', 'AcquisitionDateTime']}}
        try:
            ordered, affine = dicom_geometry(items, settings)
            item.update(valid=True, files=[str(p) for _, p in ordered],
                        shape=[int(first.Rows), int(first.Columns), len(items)],
                        spacing=nib.affines.voxel_sizes(affine).round(5).tolist(), spatial_units='mm',
                        orientation=''.join(nib.aff2axcodes(affine)), affine=affine.tolist())
        except ValueError as exc:
            item['error'] = str(exc)
        entries.append(item)
    if not entries:
        fail("No supported DICOM or NIfTI series were found")
    inventory = {'series': entries, 'files_detected': len(expanded), 'ignored_files': ignored}
    for entry in entries:
        entry['files'] = [owned_path(settings.storage_dir, p).relative_to(settings.storage_dir.resolve()).as_posix()
                          if Path(p).resolve().is_relative_to(settings.storage_dir.resolve()) else p for p in entry['files']]
    (output / 'inventory.json').write_text(json.dumps(inventory), encoding='utf-8')
    return {**inventory, 'series': [{k: v for k, v in e.items() if k not in {'files', 'affine'}} for e in entries]}


def read_series(item, settings):
    if item['format'] == 'NIfTI':
        image = nib.load(owned_path(settings.storage_dir, item['files'][0]) if not Path(item['files'][0]).is_absolute() else item['files'][0])
        arr = validate_volume(image, settings)
        affine = image.affine.copy()
        unit = image.header.get_xyzt_units()[0]
        factor = {'meter': 1000, 'micron': 0.001}.get(unit, 1)
        affine[:3, :] *= factor
        result = nib.Nifti1Image(arr, affine)
        result.header.set_xyzt_units('mm' if unit != 'unknown' else 'unknown')
        return result
    import pydicom
    # Revalidate headers at decode time as well.
    paths = [owned_path(settings.storage_dir, p) if not Path(p).is_absolute() else Path(p) for p in item['files']]
    headers = [(pydicom.dcmread(p, stop_before_pixels=True), p) for p in paths]
    ordered, affine = dicom_geometry(headers, settings)
    first = ordered[0][0]
    arr = np.empty((int(first.Rows), int(first.Columns), len(ordered)), np.float32)
    for i, (_, path) in enumerate(ordered):
        try:
            ds = pydicom.dcmread(path)
            arr[:, :, i] = ds.pixel_array.astype(np.float32) * float(ds.get('RescaleSlope', 1)) + float(ds.get('RescaleIntercept', 0))
        except Exception as exc:
            fail('DICOM pixels could not be decoded; compressed transfer syntax may require a codec')
    result = nib.Nifti1Image(arr, affine)
    result.header.set_xyzt_units('mm')
    validate_volume(result, settings)
    return result


def normalise_view(arr):
    # Sample only for display window estimation; original voxels are retained for AI.
    sample = arr[::max(1, arr.shape[0] // 96), ::max(1, arr.shape[1] // 96), ::max(1, arr.shape[2] // 96)]
    foreground = sample[np.abs(sample) > 0]
    lo, hi = np.percentile(foreground if foreground.size else sample, [1, 99])
    return np.round(np.clip((arr - lo) / max(hi - lo, 1e-6), 0, 1) * 255).astype(np.uint8)


def prepare(inputs, output, options, settings):
    inventory_path = output / 'inventory.json'
    if not inventory_path.exists():
        inspect(inputs, output, settings)
    inventory = json.loads(inventory_path.read_text(encoding='utf-8'))
    ids = options.get('series_ids') or []
    chosen = [e for e in inventory['series'] if e['id'] in ids]
    if len(chosen) != len(ids) or not 1 <= len(chosen) <= 4 or any(not e['valid'] for e in chosen):
        fail('Select one to four validated series')
    if sum(int(np.prod(e['shape'])) for e in chosen) > settings.max_volume_voxels:
        fail('Selected series exceed combined voxel limit; process fewer series at once')
    studies = {e.get('study_uid') for e in chosen if e.get('study_uid')}
    if len(studies) > 1:
        fail('Selected series belong to different studies')
    relative = output.relative_to(settings.storage_dir).as_posix()
    assets, meta, native_paths, warnings = {}, {}, {}, []
    reference = None
    for item in chosen:
        channel = options.get('modality_map', {}).get(item['id']) or item.get('sequence') or item['id']
        if channel in meta:
            fail('Duplicate sequence assignment; select one series per modality')
        if channel not in MODALITIES and channel != item['id']:
            fail('Invalid modality assignment')
        image = read_series(item, settings)
        native_path = output / f'native_{channel}.nii.gz'
        nib.save(image, native_path)
        native_paths[channel] = native_path
        canonical = nib.as_closest_canonical(image)
        # Anatomical planes must be aligned to world axes, not merely reoriented.
        spacing = nib.affines.voxel_sizes(canonical.affine)
        shape, affine = vox2out_vox((canonical.shape, canonical.affine), voxel_sizes=spacing)
        factor = max(1.0, max(shape) / 256)
        shape, affine = vox2out_vox((canonical.shape, canonical.affine), voxel_sizes=spacing * factor)
        if np.prod(shape) > settings.max_volume_voxels:
            fail('Resampled viewer volume exceeds voxel limit')
        if reference is None:
            reference = (shape, affine)
        else:
            # Additional sequences only share a viewer grid if geometrically aligned.
            if not np.allclose(nib.affines.apply_affine(image.affine, (np.array(image.shape)-1)/2),
                               nib.affines.apply_affine(reference[1], (np.array(reference[0])-1)/2), atol=2):
                fail('Selected sequences are not aligned; register them before combining')
        viewer = resample_from_to(image, reference, order=1)
        view = normalise_view(viewer.get_fdata(dtype=np.float32, caching='unchanged'))
        np.save(output / f'view_{channel}.npy', view, allow_pickle=False)
        assets[f'view_{channel}'] = relative + f'/view_{channel}.npy'
        assets[f'volume_{channel}'] = relative + f'/native_{channel}.nii.gz'
        warnings.extend(item.get('warnings', []))
        meta[channel] = {k: v for k, v in item.items() if k not in {'files', 'affine'}}
        meta[channel].update(shape=list(view.shape), spacing=nib.affines.voxel_sizes(reference[1]).tolist(),
                             spatial_units=image.header.get_xyzt_units()[0], affine=reference[1].tolist(),
                             source_shape=item['shape'], source_spacing=item['spacing'],
                             source_slices=item['slices'], orientation='RAS', slices=view.shape[2])
        del image, canonical, viewer, view
    selected = next(iter(meta))
    shape = meta[selected]['shape']
    result = {'inference_executed': False, 'measurements': {}, 'predictions': [], 'assets': assets,
              'warnings': list(dict.fromkeys(warnings)), 'model': {'name': 'MONAI SegResNet', 'status': 'UNAVAILABLE'},
              'metadata_json': {'modalities': meta, 'default_modality': selected, 'reconstruction': 'READY',
                                'files_detected': inventory['files_detected'], 'series_detected': len(inventory['series']),
                                'slices_count': dict(zip(['sagittal', 'coronal', 'axial'], shape)),
                                'display_note': 'Axis-aligned RAS reconstruction. Viewer resampled to at most 256 samples per axis; source geometry retained.'}}
    for plane, axis in [('axial', 2), ('coronal', 1), ('sagittal', 0)]:
        name = 'original' if plane == 'axial' else plane
        (output / f'{name}.png').write_bytes(slice_png(settings.storage_dir, assets, selected, plane, shape[axis]//2, False, .45, 1, .5))
        assets[name] = relative + f'/{name}.png'
    result['metadata_json']['filmstrip'] = [int(i) for i in np.unique(np.linspace(0, shape[2]-1, min(12, shape[2])).round())]
    return result, {'native_paths': native_paths, 'reference': reference, 'options': options}


def slice_png(root, assets, modality, plane, index, overlay=False, opacity=.45, window=1., level=.5, mode='mri'):
    if f'view_{modality}' not in assets:
        raise ValueError('MRI sequence not available')
    volume = np.load(owned_path(root, assets[f'view_{modality}']), mmap_mode='r', allow_pickle=False)
    axis = {'axial': 2, 'coronal': 1, 'sagittal': 0}[plane]
    if index < 0 or index >= volume.shape[axis]:
        raise ValueError('Slice index out of range')
    pixels = np.rot90(np.take(volume, index, axis=axis)).astype(np.float32) / 255
    pixels = np.clip((pixels-level) / max(window, .05) + .5, 0, 1)
    rgb = np.repeat(pixels[..., None], 3, axis=-1)
    if mode == 'mask':
        rgb[:] = 0
    if (overlay or mode == 'mask') and 'segmentation_view' in assets:
        mask = np.load(owned_path(root, assets['segmentation_view']), mmap_mode='r', allow_pickle=False)
        labels = np.rot90(np.take(mask, index, axis=axis))
        for label, color in {1: [.96, .33, .4], 2: [.22, .78, .57], 4: [1, .78, .3]}.items():
            hit = labels == label
            alpha = 1 if mode == 'mask' else opacity
            rgb[hit] = rgb[hit]*(1-alpha) + np.asarray(color)*alpha
    buffer = io.BytesIO()
    Image.fromarray(np.round(rgb*255).astype(np.uint8)).save(buffer, 'PNG')
    return buffer.getvalue()


def tumour_volumes(mask, affine, unit='mm'):
    counts = {name: np.isin(mask, labels) for name, labels in
              {'whole_tumour': [1, 2, 4], 'tumour_core': [1, 4], 'enhancing_tumour': [4], 'edema': [2]}.items()}
    result = {}
    factor = {'mm': 1., 'meter': 1000., 'micron': .001}.get(unit)
    voxel_mm3 = abs(float(np.linalg.det(affine[:3, :3]))) * factor**3 if factor else None
    if voxel_mm3 is not None:
        result['voxel_volume_mm3'] = voxel_mm3
    for name, hits in counts.items():
        count = int(np.count_nonzero(hits))
        result[f'{name}_voxel_count'] = count
        if voxel_mm3 is not None:
            result[f'{name}_volume_cm3'] = round(count*voxel_mm3/1000, 4)
    points = np.argwhere(counts['whole_tumour'])
    if len(points):
        result['affected_axial_range_zero_based'] = [int(points[:, 2].min()), int(points[:, 2].max())]
        if factor:
            lo, hi = points.min(0), points.max(0)
            result['bounding_dimensions_mm'] = ((hi-lo+1)*nib.affines.voxel_sizes(affine)*factor).round(3).tolist()
            result['centroid_ras_mm'] = (nib.affines.apply_affine(affine, points.mean(0))*factor).round(3).tolist()
    return result


def mesh(mask, affine, name, color):
    from skimage.measure import marching_cubes
    if not np.any(mask):
        return None
    vertices, faces, _, _ = marching_cubes(np.pad(mask.astype(np.float32), 1), .5, step_size=max(1, int(np.ceil(max(mask.shape)/128))))
    vertices = nib.affines.apply_affine(affine, vertices-1)
    return {'name': name, 'color': color, 'vertices': vertices.round(3).tolist(), 'faces': faces.tolist()}


def infer(context, result, model, info, output, settings, demo_mode=False):
    missing = [m for m in MODALITIES if m not in context['native_paths']]
    result['metadata_json']['missing_modalities'] = missing
    if model is None or missing:
        result['model'] = {'name': info.get('name', 'MONAI SegResNet'), 'version': info.get('version'), 'status': 'UNAVAILABLE' if model is None else 'INPUT_REQUIRED'}
        result['model_error'] = ('Missing required modalities: ' + ', '.join(missing) + '. ') if missing else ''
        if model is None:
            result['model_error'] += 'Verified segmentation checkpoint is not installed.'
        result['warnings'].append('Segmentation was not performed. Reconstruction remains available; no tumor findings were generated.')
        return
    if not context.get('options', {}).get('preprocessed_confirmed'):
        result['model'] = {'name': info.get('name', 'MONAI SegResNet'), 'version': info.get('version'), 'status': 'INPUT_REQUIRED'}
        result['model_error'] = 'Confirm skull-stripped, atlas-aligned and co-registered 1 mm inputs before segmentation.'
        result['warnings'].append('Input preparation has not been confirmed. Reconstruction remains available; no segmentation was performed.')
        return
    from .segmentation import run_segmentation
    mask, affine = run_segmentation(context['native_paths'], model, info, settings)
    result['warnings'].append(info.get('scope', 'Research model; expert review required.'))
    result['measurements'] = tumour_volumes(mask, affine, 'mm')
    mask_image = nib.Nifti1Image(mask.astype(np.uint8), affine)
    mask_image.header.set_xyzt_units('mm')
    nib.save(mask_image, output / 'segmentation.nii.gz')
    display_mask = np.asarray(resample_from_to(mask_image, context['reference'], order=0).dataobj, dtype=np.uint8)
    np.save(output / 'segmentation_view.npy', display_mask, allow_pickle=False)
    relative = output.relative_to(settings.storage_dir).as_posix()
    result['assets'].update(segmentation=relative+'/segmentation.nii.gz', segmentation_view=relative+'/segmentation_view.npy')
    meshes = [mesh(mask == label, affine, name, color) for label, name, color in
              [(1, 'Tumor core (non-enhancing)', '#f45566'), (2, 'Edema', '#38c890'), (4, 'Enhancing tumor', '#ffca4c')]]
    (output / 'meshes.json').write_text(json.dumps({'meshes': [m for m in meshes if m], 'units': 'mm'}))
    result['assets']['meshes'] = relative+'/meshes.json'
    result['inference_executed'] = True
    result['model'] = {k: info[k] for k in ['name', 'version', 'source', 'license', 'sha256', 'adapter'] if k in info}
    result['model']['status'] = 'COMPLETED'
    result['predictions'] = [{'label': 'Model-segmented region', 'volume_cm3': result['measurements']['whole_tumour_volume_cm3']}]
    result['metadata_json']['affected_display_slices'] = np.flatnonzero(np.any(display_mask > 0, axis=(0, 1))).tolist()
