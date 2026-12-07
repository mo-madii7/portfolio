@echo off
setlocal
title MO PLUGIN - setup
set "D=%TEMP%\mo-setup"
if exist "%D%" rd /s /q "%D%"
mkdir "%D%" 2>nul
echo.
echo   MO PLUGIN - setup
echo   -----------------
echo.
echo   Downloading the latest plugin...
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ProgressPreference='SilentlyContinue'; Invoke-WebRequest -UseBasicParsing -Uri ('https://mo-madii7.github.io/portfolio/plugin/MO-Plugin-latest.zip?t=' + (Get-Date).Ticks) -OutFile ('%D%\code.zip'); Expand-Archive -LiteralPath ('%D%\code.zip') -DestinationPath '%D%' -Force; Invoke-WebRequest -UseBasicParsing -Uri ('https://mo-madii7.github.io/portfolio/plugin/install.ps1?t=' + (Get-Date).Ticks) -OutFile ('%D%\install.ps1')"
if not exist "%D%\com.madih.panel\CSXS\manifest.xml" goto :bad
if not exist "%D%\install.ps1" goto :bad
echo   Running the installer...
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%D%\install.ps1"
echo.
pause
exit /b 0

:bad
echo.
echo   The download did not work. Check your internet connection and run this file again.
echo.
pause
exit /b 1
