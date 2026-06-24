@echo off
setlocal
cd /d "%~dp0"

:loop
echo ==========================================
echo Starting Angular dev server at %date% %time%
echo URL: http://localhost:3000/home
echo Press Ctrl+C in this window to stop.
echo ==========================================

call npm start

echo.
echo Dev server stopped unexpectedly. Restarting in 3 seconds...
ping 127.0.0.1 -n 4 >nul
goto loop
