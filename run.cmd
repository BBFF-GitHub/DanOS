@echo off
rem Starts DanOS with its Strava, PSN and My Grounds servers in this window. Ctrl+C stops them all.
rem The first run also installs what they need, so it takes a little longer.
cd /d "%~dp0"

if not exist node_modules (
  echo Installing the app's packages...
  call npm install || goto :failed
)

if not exist .venv\.ready (
  echo Setting up Python for the Strava, PSN and My Grounds servers...
  py -3 -m venv .venv || goto :failed
  .venv\Scripts\python -m pip install --disable-pip-version-check -r requirements.txt || goto :failed
  echo ready> .venv\.ready
)

npm run dev
exit /b

:failed
echo.
echo Setup didn't finish. The message above says why. Fix it, then run this again.
pause
exit /b 1
