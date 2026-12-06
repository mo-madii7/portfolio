@echo off
chcp 65001 >nul
setlocal
title MO Plugin - Installer
echo.
echo   MO PLUGIN - التثبيت
echo   ------------------------------
echo   بيثبت البلاجن في فوتوشوب لوحده. استنى لحد ما تخلص.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -Command "$ErrorActionPreference='Stop'; try { $ProgressPreference='SilentlyContinue'; $api='https://api.github.com/repos/mo-madii7/portfolio/releases/tags/setup-latest'; $rel=Invoke-RestMethod -Uri $api -Headers @{'User-Agent'='mo-plugin-installer'}; $a=$rel.assets | Where-Object { $_.name -like '*.zip' } | Select-Object -First 1; if (-not $a) { throw 'مفيش ملف تثبيت في آخر إصدار.' }; Write-Host 'بنزّل آخر نسخة...' -ForegroundColor Cyan; $tmp=Join-Path $env:TEMP 'mo-plugin-setup.zip'; Invoke-WebRequest -Uri $a.browser_download_url -OutFile $tmp -UseBasicParsing; Write-Host 'بنفك الملف ونركّب...' -ForegroundColor Cyan; $dest=Join-Path $env:APPDATA 'Adobe\CEP\extensions'; New-Item -ItemType Directory -Force -Path $dest | Out-Null; $panel=Join-Path $dest 'com.madih.panel'; if (Test-Path $panel) { Remove-Item -Recurse -Force $panel }; Expand-Archive -Path $tmp -DestinationPath $dest -Force; foreach ($v in 9..12) { $k='HKCU:\Software\Adobe\CSXS.' + $v; New-Item -Force -Path $k | Out-Null; Set-ItemProperty -Path $k -Name PlayerDebugMode -Value '1' }; $r=@('MO PLUGIN','','طريقة التشغيل:','1) اقفل فوتوشوب وافتحه تاني.','2) من قايمة Window > Extensions اختار MO PLUGIN.','','ملاحظة: أول مرة تفتح المكتبة اضغط «حمّل المكتبة» عشان تنزّل العناصر.','لو حصلت مشكلة، شغّل ملف التثبيت تاني.'); Set-Content -Path (Join-Path '%~dp0' 'اقرأني.txt') -Value $r -Encoding UTF8; Write-Host ''; Write-Host 'تم التثبيت بنجاح.' -ForegroundColor Green; Write-Host 'اقفل فوتوشوب وافتحه تاني، وبعدها هتلاقي MO PLUGIN في Window > Extensions.' -ForegroundColor Green } catch { Write-Host ''; Write-Host ('التثبيت ما كمّلش: ' + $_.Exception.Message) -ForegroundColor Red; Write-Host 'اتأكد إن النت شغال، وجرب تشغّل الملف تاني.' -ForegroundColor Yellow }"
echo.
echo   خلصنا. تقدر تقفل الشباك ده.
pause
