@echo off
setlocal EnableExtensions

set "ROOT=%~dp0"
set "SCRIPT=%ROOT%scripts\start-artist-web-world.ps1"

title Start Artist Web World

if not exist "%SCRIPT%" (
  echo ERROR: Could not find launcher script:
  echo %SCRIPT%
  echo.
  pause
  exit /b 1
)

powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%SCRIPT%"
set "EXITCODE=%ERRORLEVEL%"

if not "%EXITCODE%"=="0" (
  echo.
  echo Artist Web World launcher stopped with exit code %EXITCODE%.
  echo.
  pause
)

exit /b %EXITCODE%
