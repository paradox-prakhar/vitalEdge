@echo off
title VitalEdge - Fix and Launch
color 0A

echo.
echo  ============================================
echo   VitalEdge - Clean Install and Launch
echo  ============================================
echo.

:: Step 1: Kill any running Metro / Node processes
echo  [1/4] Stopping any running servers...
taskkill /f /im node.exe >nul 2>&1
timeout /t 2 /nobreak >nul

:: Step 2: Delete remaining corrupted files (if any)
echo  [2/4] Cleaning up...
if exist node_modules rmdir /s /q node_modules
if exist package-lock.json del /q package-lock.json
if exist .expo rmdir /s /q .expo

:: Step 3: Fresh install
echo  [3/4] Running fresh npm install...
call npm install
if %errorlevel% neq 0 (
    echo.
    echo  ERROR: npm install failed!
    pause
    exit /b 1
)

echo.
echo  [4/4] Starting app on Android...
echo.
echo  Make sure your Android Emulator is running!
echo  Press any key to launch...
pause > nul

call npx expo start --clear --android

pause
