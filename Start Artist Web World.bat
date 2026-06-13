@echo off
setlocal EnableExtensions

set "ROOT=%~dp0"
cd /d "%ROOT%"

title Start Artist Web World

echo.
echo Starting Artist Web World...
echo Project folder: %ROOT%
echo.

where git >nul 2>&1
if not errorlevel 1 (
  if exist ".git" (
    echo Checking for project updates from Git...
    git pull --ff-only
    if errorlevel 1 (
      echo.
      echo WARNING: Could not auto-update from Git.
      echo This can happen if there are local changes or no remote branch is configured.
      echo Continuing with the local project files.
      echo.
    ) else (
      echo.
    )
  )
)

where npm >nul 2>&1
if errorlevel 1 (
  echo ERROR: npm was not found.
  echo Install Node.js first, then run this file again:
  echo https://nodejs.org/
  echo.
  pause
  exit /b 1
)

if not exist "package.json" (
  echo ERROR: package.json was not found in this folder.
  echo Put this start file in the Artist_Web_World project root.
  echo.
  pause
  exit /b 1
)

echo Installing or updating dependencies...
echo npm will be quick when everything is already up to date.
call npm install
if errorlevel 1 (
  echo.
  echo ERROR: npm install failed.
  pause
  exit /b 1
)
echo.

echo Opening worker in a separate window...
start "Artist Web World - Worker" cmd /k "cd /d ""%ROOT%"" && npm run worker:dev"

echo Opening web app in a separate window...
start "Artist Web World - Web" cmd /k "cd /d ""%ROOT%"" && npm run dev"

echo.
echo Waiting a moment before opening the browser...
timeout /t 6 /nobreak >nul
start "" "http://localhost:3000"

echo.
echo Artist Web World is starting.
echo Public site: http://localhost:3000
echo Admin:       http://localhost:3000/admin
echo.
echo Keep the Worker and Web windows open while using the app.
echo You can close this launcher window.
echo.
pause
exit /b 0
