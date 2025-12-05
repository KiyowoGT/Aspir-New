@echo off
echo ==========================================
echo      Git Push Automation Script
echo ==========================================

echo [Step 1/5] Initializing Git...
if not exist ".git" (
    git init
    echo - Git initialized.
) else (
    echo - Git already initialized.
)

echo.
echo [Step 2/5] Configuring Remote...
:: Remove origin if it exists to ensure we use the correct one
git remote remove origin 2>nul
git remote add origin https://github.com/KiyowoGT/Aspir-New.git
echo - Remote 'origin' set to https://github.com/KiyowoGT/Aspir-New.git

echo.
echo [Step 3/5] Adding files...
git add .

echo.
echo [Step 4/5] Committing changes...
set /p commitMsg="Enter commit message (default: 'Update bot features'): "
if "%commitMsg%"=="" set commitMsg=Update bot features
git commit -m "%commitMsg%"

echo.
echo [Step 5/5] Pushing to GitHub...
echo Note: If this is the first time, a browser window may pop up to sign in.
git branch -M main
git push -u origin main

echo.
echo ==========================================
echo      Process Complete
echo ==========================================
pause
