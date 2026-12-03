# Windows setup

Extract the full ZIP before launching. Install Python 3.12 x64. Double-click `START_WINDOWS.bat` and wait for the first-time dependency installation. It can take several minutes. The browser opens when the server finishes startup. You can also enter the address printed in the console. The local demo login is `drsmith` / `radiologist123`.

- First-time setup uses PyPI and the PyTorch CPU wheel index. Later runs use the local `.venv` and can work offline.
- To retry or repair package installation, double-click `SETUP_WINDOWS.bat`. If you moved the folder after setup, rename `.venv` and rerun setup so Python recreates it for the new path.
- To launch without automatically opening a browser, open Command Prompt in the project folder and run `START_WINDOWS.bat --no-browser`.
- To check the model files and load each model, run `.venv\Scripts\python.exe backend\verify_models.py` from the project folder.
- The source package runs with the same launcher. Add the original model files as described in the README if you need AI inference.
- To rebuild the frontend after editing, install Node.js, open Command Prompt in `frontend` and run `npm ci` followed by `npm run build`.

SQLite, uploads, derived files and reports are stored under `data/` by default. Back up that folder to retain your local studies. The supplied package starts with an empty patient directory. Keep the app local and use research or synthetic inputs.

