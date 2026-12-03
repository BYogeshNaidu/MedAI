"""TorchXRayVision checkpoint contract without training-dataset imports.

The published DenseNet is the torchvision DenseNet121 architecture with a
one-channel first convolution and 18 outputs. Preprocessing follows XRV 1.4.0
datasets/utils (Apache-2.0, license retained in models/chest_xray/LICENSE).
"""
import numpy as np

PATHOLOGIES = ['Atelectasis', 'Consolidation', 'Infiltration', 'Pneumothorax',
              'Edema', 'Emphysema', 'Fibrosis', 'Effusion', 'Pneumonia',
              'Pleural_Thickening', 'Cardiomegaly', 'Nodule', 'Mass', 'Hernia',
              'Lung Lesion', 'Fracture', 'Lung Opacity', 'Enlarged Cardiomediastinum']

def network():
    import torch
    from torchvision.models import densenet121
    model = densenet121(weights=None, num_classes=len(PATHOLOGIES))
    model.features.conv0 = torch.nn.Conv2d(1, 64, kernel_size=7, stride=2, padding=3, bias=False)
    return model

def crop_bounds(shape):
    height, width = shape
    side = min(height, width)
    return height // 2 - side // 2, width // 2 - side // 2, side

def preprocess(arr):
    from skimage.transform import resize
    if arr.ndim != 2 or not np.isfinite(arr).all() or arr.min() < 0 or arr.max() > 255:
        raise ValueError('Chest input must be finite 2D grayscale in [0,255]')
    image = (2 * (arr.astype(np.float32) / 255) - 1.0) * 1024
    top, left, side = crop_bounds(arr.shape)
    image = image[None, top:top+side, left:left+side]
    return resize(image, (1,224,224), mode='constant', preserve_range=True).astype(np.float32)
