venv\Scripts\activatevenv\Scripts\activate@echo off
setlocal
cd /d "%~dp0"
echo ==========================================
echo   STUDY JUNCTION - PROJECT SETUP
echo ==========================================
where python >nul 2>nul
if errorlevel 1 (
  echo Python was not found. Install Python 3.10+ and enable "Add Python to PATH".
  pause
  exit /b 1
)
python --version
if not exist "venv\Scripts\python.exe" (
  echo Creating virtual environment...
  python -m venv venv
  if errorlevel 1 goto failed
)
echo Installing project dependencies...
venv\Scripts\python.exe -m pip install --upgrade pip
if errorlevel 1 goto failed
venv\Scripts\python.exe -m pip install -r requirements.txt
if errorlevel 1 goto failed
echo Applying database migrations...
venv\Scripts\python.exe manage.py makemigrations core
if errorlevel 1 goto failed
venv\Scripts\python.exe manage.py migrate
if errorlevel 1 goto failed
echo Loading editable starter content...
venv\Scripts\python.exe manage.py seed_demo
if errorlevel 1 goto failed
echo.
echo Setup completed successfully.
echo To create an admin account, run:
echo venv\Scripts\python.exe manage.py createsuperuser
echo Then double-click run.bat.
pause
exit /b 0
:failed
echo.
echo SETUP FAILED. Read the error above, check Python and internet access, then run setup.bat again.
pause
exit /b 1
