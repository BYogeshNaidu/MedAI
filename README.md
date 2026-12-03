# MedAI imaging workstation

MedAI is a local medical imaging research application built with React, TypeScript, Three.js, FastAPI and SQLite. It manages studies, reviews medical images, runs optional CPU inference and generates PDF reports. Use synthetic or appropriately licensed research inputs. The application and its outputs are intended for software and research demonstrations.

## Run on Windows

1. Extract the Windows ZIP into a writable folder.
2. Install 64-bit Python 3.12 and enable **Add Python to PATH**.
3. Double-click **START_WINDOWS.bat**. The first start installs packages into a project-local Python environment and requires internet access. The browser opens once the server is ready.
4. Sign in with `drsmith` and `radiologist123`. Keep the console open. Press **Ctrl+C** to stop.

The built frontend is included. The project runs without VS Code or Node.js. The server listens only on this PC. It normally uses port 8000 and prints the actual address at startup. See [Windows setup](SETUP_WINDOWS.md) for more detail.

## Imaging modules

| Module | Upstream model | Output |
| --- | --- | --- |
| Chest X-ray | TorchXRayVision DenseNet121 | Research pathology scores and Grad-CAM |
| Wrist radiographs | YOLOv7 GRAZPEDWRI-DX | Pediatric wrist detections and bounding boxes |
| Brain MRI | MONAI BraTS SegResNet 0.5.3 | Segmentation, volumes and 3D review |

Use **Patients → New Patient** to create a fictional test record before uploading. For MRI, review the series inventory and assign sequences before reconstruction. Segmentation requires co-registered, skull-stripped, atlas-aligned T1ce, T1, T2 and FLAIR scans at 1 mm spacing. See [model contracts and credits](docs/AI_MODELS.md) and [input formats](docs/DATA_FORMATS.md).

The local Windows ZIP includes the supplied weights. The GitHub source ZIP contains model manifests and attribution. To add inference to the source copy, copy the matching model subdirectories from the local ZIP into `models/`. The app reports missing weights in model status and checks the checksums of installed checkpoints.

See [architecture](docs/ARCHITECTURE.md), [API](docs/API.md), [testing](docs/TESTING.md), [privacy](docs/PRIVACY.md) and [credits and GitHub publishing](GITHUB.md).

