@echo off
cd /d "%~dp0"
where node >nul 2>&1
if %errorlevel% equ 0 (
  start "Portfolio server" cmd /k "node server.js"
  timeout /t 2 /nobreak >nul
  start "" "http://localhost:8080"
  exit /b
)
where py >nul 2>&1
if %errorlevel% equ 0 (
  start "Portfolio server" cmd /k "py -m http.server 8080 --bind 127.0.0.1"
  timeout /t 2 /nobreak >nul
  start "" "http://localhost:8080"
  exit /b
)
echo Install Node.js or Python 3, or open index.html directly.
pause
