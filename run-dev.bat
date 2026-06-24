@echo off
setlocal
cd /d "%~dp0"

echo Starting resilient Angular dev server...
start "Butcher Dev (Keep Alive)" cmd /k "cd /d \"%~dp0\" && keep-dev-alive.bat"

echo Done. Open: http://localhost:3000/home
