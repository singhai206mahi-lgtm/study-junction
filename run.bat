@echo off
setlocal
cd /d "%~dp0"
if not exist "venv\Scripts\python.exe" (
  echo Project is not set up yet. Double-click setup.bat first.
  pause
  exit /b 1
)
echo Starting Study Junction...
echo Website: http://127.0.0.1:8000/
echo Admin:   http://127.0.0.1:8000/admin/
echo Press CTRL+C to stop the server.
start "" http://127.0.0.1:8000/
venv\Scripts\python.exe manage.py runserver
pause
