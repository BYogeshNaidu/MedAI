# Inputs, geometry and resource limits

## Radiographs

Exactly one PNG, JPEG or single-frame monochrome DICOM per study. Minimum 64×64 pixels; maximum 36 million pixels. File content is decoded and validated. High-bit-depth images are normalized for viewing; DICOM modality/VOI LUT and MONOCHROME1 inversion are handled. This does not automatically establish that an image is anatomically suitable for a model.

## MRI

- Folder upload, selected DICOM files, ZIP containing DICOM, or 3D NIfTI (`.nii`, `.nii.gz`). Extensionless DICOM is accepted. ZIP traversal, duplicate/encrypted/symlink entries and expansion beyond limits are rejected.
- Headers are inventoried before pixel reconstruction; the user selects 1–4 valid series. NIfTI sequence type is not guessed as FLAIR. Suggestions from series/file names can be corrected.
- A DICOM series needs at least 3 slices. A single image/screenshot is rejected as a volume. Enhanced/multiframe DICOM, inconsistent geometry, duplicate positions, irregular gaps, varying orientations and mixed dimensions/spacing are rejected with an explanation.
- DICOM ordering uses projection of ImagePositionPatient onto the cross-product of ImageOrientationPatient vectors. Filename and InstanceNumber do not determine slice order. PixelSpacing and measured inter-slice distances define geometry; LPS coordinates are converted to RAS.
- NIfTI needs a valid coded sform/qform affine, a finite varying 3D volume and bounded dimensions. 4D volumes are rejected. Meter/micron units are converted to mm. Unknown units are explicitly retained as unknown and cannot be used for segmentation measurements.
- Selected DICOM series must belong to the same study. Multiple NIfTI volumes must be from the same subject; the app cannot establish patient identity from an arbitrary NIfTI filename. Segmentation additionally requires co-registered matching grids and all four declared sequences.

## Performance

Default total uploaded size: 500 MB per study. Up to 1000 direct files, or 5000 archive entries, with bounded uncompressed archive size. Default combined selected voxel budget: 134,217,728. These are protective upper bounds, not a claim that maximum-size inputs were benchmarked.

Volumes are reconstructed on the server. Source float data are retained as NIfTI; the viewer uses an axis-aligned RAS preview with at most 256 samples per axis and percentile-normalized 8-bit intensities. The browser requests only the needed PNG planes/thumbnails and actual segmentation surfaces when present. Window/level operates on the display-normalized range, not calibrated native signal units.

The 3D view is orthogonal slicing of the uploaded volume in physical coordinates. It is not a generic brain mesh and is not GPU ray-cast volume rendering. Orientation labels use neurological RAS display. Full source geometry remains stored for inference.

Process one subject/study at a time. No bulk 10.59 GB dataset importer or clinical metadata classifier is implemented. Studies/Patients provide subject-by-subject navigation.

Compressed DICOM pixel data may require separately installed pydicom codecs. Nonuniform/gantry-tilted or otherwise unsupported geometry is rejected rather than silently misregistered. Large clinical volumes, mobile WebGL and multiple concurrent users have not been validated.
