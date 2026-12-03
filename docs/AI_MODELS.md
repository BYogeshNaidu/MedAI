# Installed models and exact inference contracts

All three below are bundled, SHA-256 checked before loading, and were exercised with genuine research images through the running app. READY means weights loaded successfully; COMPLETED on a study means inference actually executed. A missing or incompatible model never causes generated substitute findings.

## Chest X-ray

- Publisher: [TorchXRayVision DenseNet121 all datasets](https://huggingface.co/torchxrayvision/densenet121-res224-all), pinned revision `588eadcc6a744da71f8dce768bc974ec629443f5`; Apache-2.0.
- Source checkpoint SHA-256: `56524913dd16a906422e8d8b66a7a5c46be1d82eb7ac012d8103776f1aa68899`.
- App tensor-only checkpoint `model-state.pt`: `abbacf1527c0c61e6e88d2058431b2114e3356b4a834376ec9026f61212575be`.
- The publisher's legacy serialized module was converted with a restricted global allowlist and pinned hash. The application loads only the exported state dictionary with `weights_only=True`, into an equivalent torchvision DenseNet121 (one input channel, 18 outputs), with strict state-dictionary loading. The runtime follows the exact publisher preprocessing and class order without importing training-dataset modules. This avoids an unnecessary pandas native-DLL import that Windows Application Control rejected; no security policy was changed. The original checkpoint, license and conversion script are retained for provenance.
- Single frontal chest image: grayscale, center-square crop, resize 224×224, XRV intensity normalization to [-1024,1024]. Eighteen sigmoid pathology activation scores are returned in the checkpoint's declared class order. Grad-CAM is derived from model gradients for the selected target (Pneumonia by default), then mapped back to the cropped source area.
- Scores are research activations, not calibrated clinical probabilities. Grad-CAM is model attention, not lesion segmentation; no lesion dimensions are invented.

## Fracture localization

- Publisher: [YOLOv7 Bone Fracture Detection](https://github.com/mdciri/YOLOv7-Bone-Fracture-Detection), release `trained-models`, `yolov7-p6-bonefracture.onnx`; GPL-3.0 license included. Publisher inference source and class configuration are included beside the checkpoint; the linked repository provides the training/export source.
- SHA-256: `bf65ea16ed4a6b7cc911e60420100aeae0eb748eb8ab8ff7e88544c7c00a9320`.
- Training domain: **pediatric wrist trauma radiographs (GRAZPEDWRI-DX)**. Adult images and other body regions are outside that domain.
- Publisher preprocessing: RGB, OpenCV bilinear resize 640×640, [0,1], NCHW. ONNX Runtime CPU executes the exported graph. The graph emits xyxy/score/class detections; threshold 0.3. Coordinates are mapped back to source width/height and checked for valid bounds.
- Nine publisher classes: boneanomaly, bonelesion, foreignbody, fracture, metal, periostealreaction, pronatorsign, softtissue, text. Acquisition text-marker detections are excluded from medical findings. Boxes are not masks; no fracture type, displacement, physical length or heatmap is inferred from them.

## MRI tumor segmentation

- Publisher: [MONAI BraTS MRI Segmentation bundle 0.5.3](https://huggingface.co/MONAI/brats_mri_segmentation/tree/0.5.3); Apache-2.0. Publisher model card, metadata and inference config are included.
- SHA-256: `860ccb3f1c21c99d0410ad8a1ac4ef6b8fab60cec0a503b0ba42675741a750ae`.
- SegResNet: 3D, 4 input channels, 3 outputs, init_filters=16, blocks_down=[1,2,2,4], blocks_up=[1,1,1], dropout_prob=0.2.
- Exact channel order: **T1ce, T1, T2, FLAIR**. Source-grid orientation is retained for inference, matching the publisher contract. The separate browser preview is resampled to RAS.
- Inputs must already be skull-stripped, registered, atlas-aligned, on the same 1 mm isotropic grid with known mm units. The user confirms preparation; geometry is validated, but the app cannot automatically prove skull stripping or registration quality. It never duplicates one sequence into four channels.
- Nonzero voxels are z-score normalized per channel. CPU sliding windows use 96×96×96, batch=1, overlap=0.5, aggregation on CPU. This reduces memory on this laptop. **The publisher uses 240×240×160 windows; this changed window size may change output. Published model accuracy cannot be claimed for this configuration.**
- Sigmoid channels are tumor core, whole tumor, enhancing tumor, threshold 0.5. Exclusive labels are 1 non-enhancing core, 2 edema, 4 enhancing tumor, with enhancing/core priority. Saved source-grid NIfTI mask drives volume calculations (voxel count × absolute affine determinant), and nearest-neighbor resampling drives viewer overlays. Marching cubes uses the actual mask and affine for 3D surfaces.
- Reconstruction remains available without segmentation when inputs are incomplete. No diagnosis, tumor grade, clinical lobe name, or confidence is fabricated.

## Runtime and provenance

Windows/Python 3.12; torch 2.14.0+cpu, torchvision 0.29.0+cpu, torchxrayvision 1.4.0, MONAI 1.4.0, ONNX Runtime 1.30.0, numpy 1.26.4. Full versions are in `backend/requirements-tested.txt`. Each `models/<kind>/manifest.json` records the source, license, hash and adapter settings. Weights load at startup. The Model Status page can explicitly verify/reload them.

Do not treat a new arbitrary checkpoint as compatible by changing its filename. Each architecture/preprocessing/output contract must match its adapter. Model errors preserve valid reconstructed/viewable images.
