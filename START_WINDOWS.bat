@echo off
setlocal
cd /d "%~dp0"
if not exist ".venv\medai-ready" (
  call "%~dp0SETUP_WINDOWS.bat" --from-start
  if errorlevel 1 goto fail
)
".venv\Scripts\python.exe" launch_medai.py %*
if errorlevel 1 goto fail
exit /b 0

:fail
echo MedAI could not start. See the error above and SETUP_WINDOWS.md.
pause
exit /b 1

