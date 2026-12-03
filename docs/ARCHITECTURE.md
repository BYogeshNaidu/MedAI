# Application architecture

The original React 18 + TypeScript + Vite/Tailwind frontend, Three.js library, FastAPI API, SQLAlchemy models, SQLite database, model registry, background queue and ReportLab reporting architecture are preserved.

`UploadPanel` → authenticated `/api/examinations` → bounded source storage → single-process `JobQueue`.

MRI jobs first inspect headers and enter `AWAITING_SELECTION`. The series-review form supplies series IDs and sequence assignments. Reconstruction revalidates geometry, sorts physical DICOM coordinates, decodes pixels into a native volume, and resamples an optimized RAS viewing grid. Per-sequence source and viewer affine/spacing/matrix are recorded. Public results expose authenticated asset URLs, not local storage paths.

`useStudy` restores actual studies by `studyId` and polls asynchronous status. All three `SliceView` instances share one XYZ cursor with `VolumeViewer`; three textured planes are placed in the same physical RAS geometry. PNGs are cached in the browser by URL and regenerated from memory-mapped arrays as needed. The filmstrip uses actual indices from the uploaded volume.

Optional inference is separate from reconstruction. Explicit model contracts, checksum checks and required modality validation gate inference. Exceptions leave valid source/volume assets visible with an error state. No synthetic output path is exposed. Clinical outputs must come from actual model tensors.

Reports are built from stored patient/study/result records. The PDF preview rasterizes the exact stored PDF using PDFium so embedded browsers can display it. Download returns the original PDF. Test inputs and unavailable inference are labelled in both the interface and report.

Storage is local under `data/uploads`, `data/processed`, `data/reports`; database table architecture is unchanged. New source/asset paths are relative to the data directory. Imported records with absent files remain as legacy entries; their old simulated assets are blocked. Real counts and default history exclude legacy/demo/test studies.
