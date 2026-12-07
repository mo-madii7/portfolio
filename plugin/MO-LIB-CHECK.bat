@echo off
setlocal
title MO PLUGIN - library check
echo.
echo   MO PLUGIN - library check
echo   ------------------------
echo.
echo   This only reads your folders and prints a report. It changes nothing.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$u='https://mo-madii7.github.io/portfolio/plugin/MO-LIB-CHECK.ps1'; $p=Join-Path $env:TEMP 'MO-LIB-CHECK.ps1'; try { (New-Object Net.WebClient).DownloadFile($u+'?t='+[DateTime]::Now.Ticks,$p) } catch { Write-Host 'Download failed - check your internet.' -ForegroundColor Red; exit 1 }; & $p -Keep"
echo.
pause
