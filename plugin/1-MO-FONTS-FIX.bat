@echo off
setlocal
title MO Fonts Fix
echo.
echo  MO Plugin - library fonts fix
echo  ------------------------------
echo  Copies the downloaded library fonts into every plugin copy,
echo  then runs the font installer inside the plugin folder.
echo.
if not exist "%~dp0MO-FONTS-FIX.ps1" goto nops1
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0MO-FONTS-FIX.ps1"
set "RC=%ERRORLEVEL%"
echo.
if not "%RC%"=="0" echo  Finished with an error. See the message above.
if "%RC%"=="0" echo  Finished. Close this window.
echo.
pause
exit /b %RC%
:nops1
echo  [x] MO-FONTS-FIX.ps1 is missing from this folder.
echo      Download it next to this file, then run this again.
echo.
pause
exit /b 1
