@echo off
setlocal
cd /d "%~dp0"

call restart-dev.bat

REM Give server a moment to boot before opening browser
ping 127.0.0.1 -n 5 >nul
start "" "http://localhost:3000/home"

echo Opened: http://localhost:3000/home
