@echo off
echo ==========================================
echo      Fixing Git Push
echo ==========================================

echo [Step 1] Ensuring Git is initialized...
if not exist ".git" git init

echo.
echo [Step 2] Configuring Remote (Force)...
git remote remove origin 2>nul
git remote add origin https://github.com/KiyowoGT/Aspir-New.git

echo.
echo [Step 3] Force Adding Files...
git add .

echo.
echo [Step 4] Committing...
:: Attempt commit. If nothing to commit (already committed), this might 'fail' but that's okay.
git commit -m "Fix: Force push initial files"

echo.
echo [Step 5] Renaming branch and pushing...
git branch -M main
git push -u origin main --force

echo.
echo ==========================================
echo      Done. If this fails, please check the error above.
echo ==========================================
pause
