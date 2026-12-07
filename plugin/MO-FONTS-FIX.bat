@echo off
chcp 65001 >nul
title MO Fonts Fix
echo.
echo  MO - إصلاح فونتات المكتبة
echo  بيدوّر على الخطوط في كل نسخ البلاجن، بيجمعها، وبعدها بيثبّتها.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0MO-FONTS-FIX.ps1" || echo  في مشكلة: اتأكد إن MO-FONTS-FIX.ps1 في نفس الفولدر.
echo.
echo  اقفل فوتوشوب وافتحه تاني عشان الخطوط تظهر.
echo.
pause
