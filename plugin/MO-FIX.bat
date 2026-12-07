@echo off
setlocal
title MO PLUGIN - fix
echo.
echo   MO PLUGIN - fix
echo   --------------
echo.
echo   1. This downloads the fix script and starts it.
echo   2. If Windows asks for permission, click Yes.
echo   3. Close Photoshop when the script asks.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$u='https://mo-madii7.github.io/portfolio/plugin/MO-FIX.ps1'; $p=Join-Path $env:TEMP 'MO-FIX.ps1'; try { (New-Object Net.WebClient).DownloadFile($u,$p) } catch { Write-Host 'Download failed - check your internet.' -ForegroundColor Red; exit 1 }; & $p"
echo.
pause
