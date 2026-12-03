@echo off
setlocal
cd /d "%~dp0"
set "MEDAI_VENV=.venv\Scripts\python.exe"
if exist ".venv\medai-ready" del ".venv\medai-ready"

if not exist "frontend\dist\index.html" (
  echo The built frontend is missing. Extract the full ZIP or see SETUP_WINDOWS.md.
  goto fail
)

if exist "%MEDAI_VENV%" goto check_venv
py -3.12 -c "import sys; assert sys.maxsize > 2**32" >nul 2>&1
if not errorlevel 1 (
  py -3.12 -m venv .venv
  if errorlevel 1 goto fail
  goto check_venv
)

python -c "import sys; assert sys.version_info[:2] == (3,12) and sys.maxsize > 2**32" >nul 2>&1
if errorlevel 1 (
  echo Install Python 3.12 x64 and enable Add Python to PATH in the installer.
  goto fail
)
python -m venv .venv
if errorlevel 1 goto fail

:check_venv
"%MEDAI_VENV%" -c "import sys; assert sys.version_info[:2] == (3,12) and sys.maxsize > 2**32"
if errorlevel 1 goto fail

echo Installing MedAI dependencies. The first install can take several minutes.
"%MEDAI_VENV%" -m pip --disable-pip-version-check install --index-url https://download.pytorch.org/whl/cpu --no-deps torch==2.14.0+cpu torchvision==0.29.0+cpu
if errorlevel 1 goto fail
"%MEDAI_VENV%" -m pip --disable-pip-version-check install -r backend\requirements-tested.txt
if errorlevel 1 goto fail
"%MEDAI_VENV%" -m pip check
if errorlevel 1 goto fail
> ".venv\medai-ready" echo ready
if errorlevel 1 goto fail
echo Setup complete.
if /i not "%~1"=="--from-start" pause
exit /b 0

:fail
echo Setup stopped. See the error above and SETUP_WINDOWS.md.
if /i not "%~1"=="--from-start" pause
exit /b 1

