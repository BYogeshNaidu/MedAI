# Testing MedAI

Run these checks after Windows setup. The backend tests use a temporary database and an empty model directory. They cover API authentication, upload validation, DICOM ordering, NIfTI geometry, missing-model behavior, persistence, report downloads and checkpoint contracts.

From the project folder:

```bat
.venv\Scripts\python.exe -m pip check
.venv\Scripts\python.exe -m pytest backend/tests -q
.venv\Scripts\python.exe backend\verify_models.py
```

Run the model verification command with the matching pretrained checkpoints installed. It checks the checksums and loads the models on the CPU. For a manual workflow check, start the app, sign in, upload a research study, inspect its model status, and generate a report from the saved result. Use the inputs and preparation described in [research inputs](RESEARCH_INPUTS.md) and [model contracts](AI_MODELS.md).

For frontend development, run these commands from the frontend folder:

```bat
npm ci
npm run build
node --test tests/*.test.mjs
```

The geometry tests cover the shared voxel cursor, click mappings and slice URLs. Software tests and sample inference do not establish clinical accuracy.
