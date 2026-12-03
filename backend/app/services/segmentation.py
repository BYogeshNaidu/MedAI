"""MONAI BraTS bundle 0.5.3 inference, with bounded CPU windowing."""
import numpy as np
import nibabel as nib


def validate_contract(info):
    if info.get('adapter') != 'monai_brats_v053':
        raise ValueError('Unsupported segmentation adapter; monai_brats_v053 contract required')
    prep = info.get('preprocessing', {})
    if prep.get('modalities') != ['t1ce', 't1', 't2', 'flair'] or prep.get('orientation') != 'source' or prep.get('normalization') != 'zscore_nonzero':
        raise ValueError('BraTS 0.5.3 requires T1ce/T1/T2/FLAIR channel order and source-grid nonzero normalization')
    if prep.get('spacing_mm') != [1, 1, 1] or info.get('output_channels') != ['tumor_core', 'whole_tumor', 'enhancing_tumor']:
        raise ValueError('Unsupported checkpoint spacing or channel order')
    if info.get('threshold') != 0.5:
        raise ValueError('This published bundle requires sigmoid threshold 0.5')
    roi = info.get('roi_size', [])
    if len(roi) != 3 or any(not isinstance(n, int) or n < 16 or n > 256 or n % 8 for n in roi):
        raise ValueError('Invalid inference window dimensions')
    net = info.get('network', {})
    expected = {'in_channels': 4, 'out_channels': 3, 'spatial_dims': 3, 'init_filters': 16, 'blocks_down': [1,2,2,4], 'blocks_up': [1,1,1], 'dropout_prob': 0.2}
    if net != expected:
        raise ValueError('SegResNet architecture does not match the published BraTS 0.5.3 checkpoint')
    if info.get('overlap') != 0.5:
        raise ValueError('BraTS inference requires 50 percent overlapping windows')


def run_segmentation(paths, model, info, settings):
    import torch
    from monai.inferers import sliding_window_inference
    validate_contract(info)
    images = [nib.load(paths[m]) for m in info['preprocessing']['modalities']]
    first = images[0]
    if any(img.header.get_xyzt_units()[0] != 'mm' for img in images):
        raise ValueError('Known millimeter geometry is required for segmentation')
    if any(img.shape != first.shape or not np.allclose(img.affine, first.affine, atol=1e-3) for img in images[1:]):
        raise ValueError('Segmentation requires co-registered sequences on the same source grid')
    if not np.allclose(nib.affines.voxel_sizes(first.affine), [1, 1, 1], atol=1e-3):
        raise ValueError('The installed BraTS model requires skull-stripped, atlas-aligned 1 mm isotropic sequences. Prepare the source sequences before segmentation; reconstruction remains available.')
    if np.prod(first.shape) * 4 > settings.max_volume_voxels:
        raise ValueError('Segmentation input exceeds combined voxel budget')
    channels = []
    for img in images:
        arr = img.get_fdata(dtype=np.float32, caching='unchanged')
        fg = arr != 0
        if not np.isfinite(arr).all() or not fg.any() or arr[fg].std() <= 1e-6:
            raise ValueError('Segmentation channel contains no usable signal')
        arr[fg] = (arr[fg] - arr[fg].mean()) / arr[fg].std()
        channels.append(arr)
    x = torch.from_numpy(np.stack(channels))[None]
    # Native source-grid orientation is retained, matching the publisher's bundle.
    # Small inputs avoid artificial padding to a much larger window.
    roi = [min(n, max(16, ((dim+7)//8)*8)) for n, dim in zip(info['roi_size'], first.shape)]
    with torch.inference_mode():
        logits = sliding_window_inference(x, roi, 1, model, overlap=info['overlap'],
                                         sw_device=info.get('device', 'cpu'), device='cpu')
        if tuple(logits.shape) != (1, 3, *first.shape) or not torch.isfinite(logits).all():
            raise ValueError('Model returned invalid segmentation tensor')
        channels_out = (torch.sigmoid(logits)[0] >= info['threshold']).cpu().numpy()
    core, whole, enhancing = channels_out
    mask = np.zeros(first.shape, dtype=np.uint8)
    mask[whole] = 2
    mask[core] = 1
    mask[enhancing] = 4
    return mask, first.affine
