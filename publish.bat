@echo off
cd /d "%~dp0"
echo ================================================
echo  Publish your changes to the live website
echo ================================================
echo.
echo Step 1 of 3: checking your project files...
call npm run validate
if errorlevel 1 (
  echo.
  echo Something needs fixing. Read the messages above, fix that file, then run this again.
  pause
  exit /b 1
)
git rev-parse --is-inside-work-tree >nul 2>&1
if errorlevel 1 (
  echo.
  echo This folder is not connected to GitHub yet. See "First-time setup" in README.md.
  pause
  exit /b 1
)
echo.
echo Step 2 of 3: saving your changes...
git add -A
git diff --cached --quiet
if not errorlevel 1 (
  echo.
  echo No changes found. Did you save your file? Nothing to publish.
  pause
  exit /b 0
)
git commit -m "Update website content"
echo.
echo Step 3 of 3: sending to GitHub...
git push
if errorlevel 1 (
  echo.
  echo The upload failed. Check your internet connection and GitHub sign-in, then run this again.
  pause
  exit /b 1
)
echo.
echo Done. Open your repository on GitHub, click the Actions tab, and wait for a green check mark.
echo Your live site updates in about 1-2 minutes. Refresh the page with Ctrl+F5.
pause
