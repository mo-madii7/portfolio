@echo off
chcp 65001 >nul
setlocal enabledelayedexpansion
title MO Fonts Fix
echo.
echo  MO — إصلاح فونتات المكتبة
echo  بيدوّر على الخطوط في كل نسخ البلاجن، بيجمعها في مكان واحد، وبعدها بيثبّتها.
echo.

set "EXT=%APPDATA%\Adobe\CEP\extensions"

rem ---------- 1) نسخ البلاجن اللي فيها jsx\host.jsx ----------
set "PLUGINS="
for /d %%E in ("%EXT%\com.madih.*") do (
  if exist "%%~E\jsx\host.jsx" (
    echo  [نسخة بلاجن] %%~E
    set "PLUGINS=!PLUGINS!%%~E;"
  )
)
if exist "D:\Adobe\jsx\host.jsx" (
  echo  [نسخة بلاجن] D:\Adobe
  set "PLUGINS=!PLUGINS!D:\Adobe;"
)
if "%PLUGINS%"=="" (
  echo.
  echo  مش لاقي أي نسخة بلاجن فيها jsx\host.jsx.
  echo  ابعت النص اللي فوق ده زي ما هو.
  echo.
  pause
  exit /b 1
)

rem ---------- 2) فولدرات library\fonts اللي فيها ملفات ----------
set "FONTS="
for /d %%E in ("%EXT%\com.madih.*") do (
  if exist "%%~E\library\fonts\*.ttf" set "FONTS=!FONTS!%%~E\library\fonts;"
  if exist "%%~E\library\fonts\*.otf" set "FONTS=!FONTS!%%~E\library\fonts;"
)
if exist "D:\Adobe\library\fonts\*.ttf" set "FONTS=!FONTS!D:\Adobe\library\fonts;"
if exist "D:\Adobe\library\fonts\*.otf" set "FONTS=!FONTS!D:\Adobe\library\fonts;"
for /d %%B in ("%APPDATA%\Adobe\CEP\mo-plugin-backup-*") do (
  if exist "%%~B\library\fonts\*.ttf" set "FONTS=!FONTS!%%~B\library\fonts;"
  for /d %%C in ("%%~B\*") do (
    if exist "%%~C\library\fonts\*.ttf" set "FONTS=!FONTS!%%~C\library\fonts;"
    if exist "%%~C\library\fonts\*.otf" set "FONTS=!FONTS!%%~C\library\fonts;"
  )
)
if "%FONTS%"=="" (
  echo.
  echo  مفيش أي فولدر library\fonts فيه خطوط على الجهاز.
  echo  يعني الخطوط مش اتنزّلت أصلاً — دوس «حمّل الخطوط» في البانل الأول.
  echo.
  pause
  exit /b 1
)

echo.
echo  فولدرات الخطوط اللي لقيتها:
for %%S in (!FONTS!) do (
  set /a C=0
  for %%F in ("%%~S\*.ttf") do set /a C+=1
  for %%F in ("%%~S\*.otf") do set /a C+=1
  echo    %%~S  [ !C! خط ]
)

rem ---------- 3) النسخ لكل نسخة بلاجن ----------
echo.
echo  بننسخ...
for %%P in (!PLUGINS!) do (
  if not exist "%%~P\library\fonts" mkdir "%%~P\library\fonts" >nul 2>&1
  for %%S in (!FONTS!) do (
    if /I not "%%~fS"=="%%~fP\library\fonts" (
      copy /y "%%~S\*.ttf" "%%~P\library\fonts\" >nul 2>&1
      copy /y "%%~S\*.otf" "%%~P\library\fonts\" >nul 2>&1
    )
  )
  set /a N=0
  for %%F in ("%%~P\library\fonts\*.ttf") do set /a N+=1
  for %%F in ("%%~P\library\fonts\*.otf") do set /a N+=1
  echo    %%~P\library\fonts  [ !N! خط ]
)

rem ---------- 4) نسخ من library\fonts لـ fonts وتشغيل التثبيت ----------
echo.
echo  بنجهّز التثبيت...
for %%P in (!PLUGINS!) do (
  if not exist "%%~P\fonts" mkdir "%%~P\fonts" >nul 2>&1
  copy /y "%%~P\library\fonts\*.ttf" "%%~P\fonts\" >nul 2>&1
  copy /y "%%~P\library\fonts\*.otf" "%%~P\fonts\" >nul 2>&1
)

set "FIRST="
for %%P in (!PLUGINS!) do if not defined FIRST set "FIRST=%%~P"

if not exist "%FIRST%\fonts\install-fonts.bat" (
  echo.
  echo  مش لاقي ملف install-fonts.bat جوه %FIRST%\fonts
  echo  الخطوط اتجمعت بس التثبيت محتاج الملف ده.
  echo.
  pause
  exit /b 1
)

echo  بنشغّل التثبيت من: %FIRST%\fonts
echo  (هيفتح نافذة تانية بتسجّل كل خط — سيبها تخلص وبعدين اقفل فوتوشوب وافتحه)
echo.
call "%FIRST%\fonts\install-fonts.bat"

echo.
echo  خلص. اقفل فوتوشوب وافتحه تاني عشان الخطوط تظهر.
echo.
pause
