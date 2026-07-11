@echo off
title VitalEdge Launcher
color 0A

echo.
echo  ========================================
echo   VitalEdge - Starting on Android
echo  ========================================
echo.
echo  Make sure your Android Emulator is
echo  running from Android Studio first!
echo.
echo  Press any key to start...
pause > nul

echo.
echo  [1/2] Clearing Expo cache...
call npx expo start --clear --android

echo.
echo  Done! Press any key to exit.
pause
