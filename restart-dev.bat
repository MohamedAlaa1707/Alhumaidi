@echo off
setlocal
cd /d "%~dp0"

echo Closing any process using port 3000...
for /f "tokens=5" %%P in ('netstat -ano ^| findstr :3000 ^| findstr LISTENING') do (
  taskkill /F /PID %%P >nul 2>&1
)

ping 127.0.0.1 -n 2 >nul

echo Starting resilient Angular dev server...
start "Butcher Dev (Keep Alive)" cmd /k "cd /d \"%~dp0\" && keep-dev-alive.bat"

echo Restart complete. Open: http://localhost:3000/home
