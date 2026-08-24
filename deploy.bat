@echo off
set PATH=C:\ProgramData\nvm\v24.19.0;%PATH%

echo [1/2] Starting Firebase Login... (Please log in from your browser)
call npx -y firebase-tools login

echo.
echo [2/2] Deploying to Firebase Hosting...
call npx -y firebase-tools deploy --only hosting

echo.
echo Done!
pause
