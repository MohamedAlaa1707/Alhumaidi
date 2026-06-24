@echo off
setlocal
cd /d "%~dp0"

echo Starting Angular dev server on http://localhost:3000 ...
npm start

if errorlevel 1 (
  echo.
  echo Failed to start dev server. Press any key to close.
  pause >nul
)
