@echo off
setlocal
title MO PLUGIN - install
echo.
echo   MO PLUGIN - install
echo   ------------------
echo.
echo   1. This downloads the newest version from the server and installs it.
echo   2. If Windows asks for permission, click Yes.
echo   3. Close Photoshop when the script asks.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$u='https://mo-madii7.github.io/portfolio/plugin/MO-FIX.ps1'; $p=Join-Path $env:TEMP 'MO-FIX.ps1'; try { (New-Object Net.WebClient).DownloadFile($u+'?t='+[DateTime]::Now.Ticks,$p) } catch { Write-Host 'Download failed - check your internet.' -ForegroundColor Red; exit 1 }; & $p -Keep"
echo.
pause
