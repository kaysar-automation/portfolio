@echo off
cd /d "%~dp0"
echo ================================================
echo  Preview your website on this computer
echo ================================================
if not exist node_modules (
  echo First time only: installing. This takes about a minute...
  call npm install
)
echo.
echo Your site will open at http://localhost:4321/
echo Leave this window open. Every time you SAVE a project file the page refreshes by itself.
echo Press Ctrl+C in this window to stop.
echo.
start "" http://localhost:4321/
call npm run dev
pause
