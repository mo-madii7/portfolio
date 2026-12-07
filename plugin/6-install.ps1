# MO PLUGIN installer - backs up and removes every previous copy, installs, then verifies.
# Every step is written to %TEMP%\mo-write-check.log (same file the panel writes to),
# because a log next to the plugin folder cannot be written when that folder is read-only.
$ErrorActionPreference = 'Stop'
$here = Split-Path -Parent $MyInvocation.MyCommand.Path
$src  = Join-Path $here 'com.madih.panel'
$ext  = 'com.madih.panel'

$logPath = ''
if ($env:TEMP) { $logPath = Join-Path $env:TEMP 'mo-write-check.log' }
elseif ($env:TMP) { $logPath = Join-Path $env:TMP 'mo-write-check.log' }
function Log([string]$msg) {
  if (-not $logPath) { return }
  try { Add-Content -LiteralPath $logPath -Value ((Get-Date).ToString('o') + ' | install | ' + $msg) } catch { }
}

function Read-Build([string]$folder) {
  $p = Join-Path $folder 'js\panel.js'
  if (Test-Path -LiteralPath $p) {
    $t = Get-Content -Raw -LiteralPath $p
    if ($t -match 'PANEL_BUILD\s*=\s*[^0-9]*([0-9]+\.[0-9]+\.[0-9]+)') { return $matches[1] }
  }
  return '?'
}
function Get-Roots {
  $r = @()
  if ($env:APPDATA) { $r += (Join-Path $env:APPDATA 'Adobe\CEP\extensions') }
  if ($env:PROGRAMDATA) { $r += (Join-Path $env:PROGRAMDATA 'Adobe\CEP\extensions') }
  if ($env:ProgramFiles) { $r += (Join-Path $env:ProgramFiles 'Common Files\Adobe\CEP\extensions') }
  if (${env:ProgramFiles(x86)}) { $r += (Join-Path ${env:ProgramFiles(x86)} 'Common Files\Adobe\CEP\extensions') }
  foreach ($b in @($env:ProgramFiles, ${env:ProgramFiles(x86)})) {
    if ($b) {
      Get-ChildItem -LiteralPath (Join-Path $b 'Adobe') -Directory -ErrorAction SilentlyContinue |
        Where-Object { $_.Name -like '*Photoshop*' } |
        ForEach-Object { $r += (Join-Path $_.FullName 'Required\CEP\extensions') }
    }
  }
  return ($r | Where-Object { $_ } | Select-Object -Unique)
}
# A folder counts as a MO copy only when its own CSXS\manifest.xml declares the bundle id.
function Find-Copies {
  $out = @()
  foreach ($r in (Get-Roots)) {
    if (-not (Test-Path -LiteralPath $r)) { continue }
    Get-ChildItem -LiteralPath $r -Directory -ErrorAction SilentlyContinue | ForEach-Object {
      $mf = Join-Path $_.FullName 'CSXS\manifest.xml'
      if (Test-Path -LiteralPath $mf) {
        try {
          if ((Get-Content -Raw -LiteralPath $mf) -match 'com\.madih\.panel') { $out += $_.FullName }
        } catch { }
      }
    }
  }
  return $out
}
function Is-Admin {
  return (New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
}

Write-Host ''
Write-Host '  MO PLUGIN - install' -ForegroundColor Cyan
Write-Host '  -------------------' -ForegroundColor Cyan

if (-not (Test-Path -LiteralPath (Join-Path $src 'CSXS\manifest.xml'))) {
  Write-Host 'مش لاقي ملفات البلاجن جنب ملف التثبيت. فك ضغط الملف كله الأول وبعدين شغّل install.bat.' -ForegroundColor Red
  Log ('abort: source missing at ' + $src)
  exit 1
}
$want = Read-Build $src
Write-Host ('  النسخة اللي هتتركب: ' + $want) -ForegroundColor Green
Log ('start want=' + $want + ' src=' + $src + ' log=' + $logPath)

# 1) Photoshop must be closed, otherwise files are locked and the old copy survives.
$procs = @(Get-Process -Name 'Photoshop', 'CEPHtmlEngine' -ErrorAction SilentlyContinue)
if ($procs.Count -gt 0) {
  Write-Host ''
  Write-Host '  فوتوشوب شغال دلوقتي. لازم يقفل خالص عشان التثبيت يمسح النسخة القديمة.' -ForegroundColor Yellow
  $ans = Read-Host '  أقفله دلوقتي؟ (y/n)'
  if ($ans -match '^(y|Y|yes|نعم)') {
    foreach ($p in $procs) { try { Stop-Process -Id $p.Id -Force -ErrorAction Stop } catch { } }
    Start-Sleep -Seconds 3
    Log 'photoshop closed by installer'
  } else {
    Write-Host '  اقفل فوتوشوب وشغّل الملف تاني. مفيش حاجة اتغيرت.' -ForegroundColor Red
    Log 'abort: photoshop running and user said no'
    exit 1
  }
}

# 2) Admin rights when a machine-wide copy is in the way.
$copies = @(Find-Copies)
if ($copies.Count -eq 0) { Log 'copies found: none' } else { foreach ($c in $copies) { Log ('copy found: ' + $c) } }
$appdataRoot = ''
if ($env:APPDATA) { $appdataRoot = Join-Path $env:APPDATA 'Adobe\CEP\extensions' }
$systemCopies = @($copies | Where-Object { -not $appdataRoot -or ($_ -notlike ($appdataRoot + '\*')) })
if ($systemCopies.Count -gt 0 -and -not (Is-Admin)) {
  Write-Host ''
  Write-Host '  فيه نسخة قديمة في مجلد النظام ومحتاجة صلاحيات أدمن. هيفتح طلب صلاحيات - اضغط Yes.' -ForegroundColor Yellow
  Log 'elevating: system copy present'
  $psArgs = @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $MyInvocation.MyCommand.Path + '"'))
  try { Start-Process -FilePath 'powershell' -Verb RunAs -ArgumentList $psArgs | Out-Null } catch {
    Write-Host '  ما اتفتحش طلب الصلاحيات. شغّل الملف بيمين الماوس > Run as administrator.' -ForegroundColor Red
    Log 'abort: elevation refused'
    exit 1
  }
  exit 0
}

# 3) Move every previous copy into one timestamped backup folder (nothing is deleted outright).
#    If a copy cannot be moved (locked files, no rights), it gets disabled instead by renaming
#    its manifest, so Photoshop stops loading it. Either way the step is written to the log.
$stamp = (Get-Date).ToString('yyyyMMdd-HHmmss')
$backupRoot = ''
if ($env:APPDATA) { $backupRoot = Join-Path $env:APPDATA ('Adobe\CEP\mo-plugin-backup-' + $stamp) }
Write-Host ''
if ($copies.Count -eq 0) {
  Write-Host '  مفيش نسخة قديمة على الجهاز.' -ForegroundColor Cyan
} else {
  Write-Host '  بناخد نسخة احتياطية من النسخ القديمة وبعدها بنشيلها...' -ForegroundColor Cyan
  try { New-Item -ItemType Directory -Force -Path $backupRoot | Out-Null } catch {
    Write-Host ('  مش قادر أعمل مجلد النسخة الاحتياطية: ' + $backupRoot) -ForegroundColor Red
    Write-Host '  مفيش حاجة اتغيرت.' -ForegroundColor Red
    Log ('abort: backup folder failed ' + $backupRoot)
    exit 1
  }
  $moved = @()
  $disabled = @()
  $failed = @()
  $i = 0
  foreach ($c in $copies) {
    $i++
    $leaf = Split-Path -Leaf $c
    $dest = Join-Path $backupRoot (('{0}-{1}' -f $i, $leaf))
    $why = ''
    try {
      Move-Item -LiteralPath $c -Destination $dest -Force -ErrorAction Stop
      $moved += $c
      Log ('removed ' + $c + ' -> ' + $dest)
      Write-Host ('   - ' + $c)
      continue
    } catch {
      $why = $_.Exception.Message
    }
    # التعطيل: إعادة تسمية المانيفست، فوتوشوب مش هيلاقي إضافة اسمها com.madih.panel في المجلد ده
    $off = $false
    try {
      $mf = Join-Path $c 'CSXS\manifest.xml'
      if (Test-Path -LiteralPath $mf) {
        Rename-Item -LiteralPath $mf -NewName 'manifest.xml.disabled' -Force -ErrorAction Stop
        $off = $true
      }
    } catch { $off = $false }
    if ($off) {
      $disabled += $c
      Log ('disabled ' + $c + ' (CSXS\manifest.xml -> manifest.xml.disabled); move failed: ' + $why)
      Write-Host ('   - ' + $c + '  (اتعطّلت)') -ForegroundColor Yellow
    } else {
      $failed += $c
      Log ('failed ' + $c + ' : ' + $why)
    }
  }
  if ($failed.Count -gt 0) {
    Write-Host ''
    Write-Host '  مقدرتش أشيل:' -ForegroundColor Red
    $failed | ForEach-Object { Write-Host ('   - ' + $_) -ForegroundColor Red }
    Write-Host ('  النسخة الاحتياطية: ' + $backupRoot) -ForegroundColor Yellow
    Write-Host ('  اللوج: ' + $logPath) -ForegroundColor Yellow
    Write-Host '  اقفل فوتوشوب (أو شغّل الملف كأدمن) وجرّب تاني. مفيش حاجة اتثبتت.' -ForegroundColor Red
    Log ('abort: ' + $failed.Count + ' copies could not be removed or disabled')
    exit 1
  }
  Write-Host ('  اتشال ' + $moved.Count + ' مجلد' + $(if ($disabled.Count -gt 0) { ' واتعطّل ' + $disabled.Count } else { '' }) + '، والنسخة الاحتياطية هنا: ' + $backupRoot) -ForegroundColor Green
  Log ('removed=' + $moved.Count + ' disabled=' + $disabled.Count + ' backup=' + $backupRoot)
}

# 4) CEP cache is left alone on purpose: it holds the extension's stored session,
#    and clearing it signs the user out on every reinstall.

# 5) Install: merge the shipped files over the existing folder instead of replacing it,
#    so the library, fonts and assets that are not part of the shipped files stay where they are.
$dest = Join-Path $env:APPDATA 'Adobe\CEP\extensions'
$target = Join-Path $dest $ext
New-Item -ItemType Directory -Force -Path $dest | Out-Null
if (Test-Path -LiteralPath $target) {
  if ($backupRoot) {
    try {
      Copy-Item -LiteralPath $target -Destination (Join-Path $backupRoot ('0-' + $ext + '-before-merge')) -Recurse -Force -ErrorAction Stop
      Log ('backup of the installed copy -> ' + $backupRoot)
    } catch { Log ('backup of the installed copy failed: ' + $_.Exception.Message) }
  }
  Log ('merging into existing folder ' + $target)
} else {
  Log ('fresh install into ' + $target)
}
New-Item -ItemType Directory -Force -Path $target | Out-Null
Copy-Item -Path (Join-Path $src '*') -Destination $target -Recurse -Force
Log ('installed ' + $want + ' into ' + $target)

# 5b) الصلاحيات: مجلد الإضافات جوه AppData\Roaming\Adobe\CEP\extensions ممكن يكون
#     اتعمل من إنستولر بصلاحية أدمن، فالمستخدم العادي مش بيقدر يكتب جوه مجلد البانل
#     والتحديث التلقائي بيفشل بصلاحية. بندّي المستخدم الحالي تحكم كامل على مجلد البانل
#     هو ومحتوياته بس، مش على شجرة CEP كلها.
try {
  $who = "$env:USERDOMAIN\$env:USERNAME"
  # لو المجلد اتعمل بحساب أدمن، الأول ناخد الملكية وبعدها ندي الصلاحية.
  & takeown /F "$target" /R /D Y 2>$null | Out-Null
  & icacls "$target" /grant "${who}:(OI)(CI)F" /T /C | Out-Null
  if ($LASTEXITCODE -eq 0) {
    Write-Host '  صلاحية الكتابة على مجلد البانل اتظبطت للمستخدم الحالي — التحديث من جوه البانل هيشتغل.' -ForegroundColor Green
    Log 'icacls: ok'
  } else {
    Write-Host '  تحذير: صلاحيات الكتابة ما اتظبطتش — التحديث التلقائي ممكن يحتاج الـSetup كل مرة.' -ForegroundColor Yellow
    Log 'icacls: failed'
  }
} catch { Write-Host '  تحذير: icacls مش متاح — التحديث التلقائي ممكن يحتاج الـSetup.' -ForegroundColor Yellow; Log 'icacls: not available' }

# 5c) تأكيد حقيقي: نكتب ملف جوه مجلد البانل ونمسحه. لو ده فشل، التحديث من جوه
#     البانل هيفشل، فلازم نقولها بصراحة بدل ما نسيبها تفشل بعدين.
$writeOk = $false
$writeWhy = ''
try {
  $probe = Join-Path $target '.mo-write-test'
  Set-Content -LiteralPath $probe -Value 'ok' -Encoding ASCII -ErrorAction Stop
  if (Test-Path -LiteralPath $probe) { Remove-Item -LiteralPath $probe -Force -ErrorAction Stop; $writeOk = $true }
} catch { $writeOk = $false; $writeWhy = $_.Exception.Message }
Log ('write-check target=' + $target + ' result=' + $(if ($writeOk) { 'OK' } else { 'FAIL ' + $writeWhy }))
if ($writeOk) {
  Write-Host '  اتأكدنا: البلاجن بيكتب جوه مجلده من غير أدمن — التحديث التلقائي هيشتغل.' -ForegroundColor Green
} else {
  Write-Host '  مش قادر أكتب جوه مجلد البلاجن بالحساب الحالي.' -ForegroundColor Red
  Write-Host '  التحديث من جوه البانل مش هيشتغل على الجهاز ده لحد ما الصلاحية تتظبط.' -ForegroundColor Red
  Write-Host ('  ظبطها يدوي: icacls "' + $target + '" /grant "%USERDOMAIN%\%USERNAME%:(OI)(CI)F" /T') -ForegroundColor Yellow
}

try {
  foreach ($v in 7..12) {
    $k = 'HKCU:\Software\Adobe\CSXS.' + $v
    New-Item -Force -Path $k | Out-Null
    Set-ItemProperty -Path $k -Name PlayerDebugMode -Value '1'
  }
} catch { Write-Host '  تحذير: مفتاح PlayerDebugMode ما اتظبطش (غالبًا صلاحيات) — البلاجن ممكن يحتاج تفعيل يدوي.' -ForegroundColor Yellow; Log 'PlayerDebugMode: failed' }

# 6) Verify: the installed copy must be the build we shipped, and it must be the only copy.
$got = Read-Build $target
$left = @(Find-Copies)
Write-Host ''
if ($got -ne $want) {
  Write-Host ('  التثبيت ما كمّلش صح: المطلوب ' + $want + ' واللي اتثبت ' + $got) -ForegroundColor Red
  Write-Host ('  النسخة القديمة محفوظة في: ' + $backupRoot) -ForegroundColor Yellow
  Log ('verify: MISMATCH want=' + $want + ' got=' + $got)
  exit 1
}
if ($left.Count -gt 1) {
  Write-Host ('  اتركب ' + $got + ' بس لسه فيه ' + ($left.Count - 1) + ' نسخة تانية على الجهاز:') -ForegroundColor Yellow
  $left | ForEach-Object { Write-Host ('   - ' + $_) -ForegroundColor Yellow }
  foreach ($l in $left) { Log ('verify: other copy still there: ' + $l) }
} else {
  Write-Host ('  تم تثبيت ' + $got + ' — نسخة واحدة بس على الجهاز.') -ForegroundColor Green
}
Write-Host ('  المكان: ' + $target) -ForegroundColor Green
if ($copies.Count -gt 0) { Write-Host ('  اللي اتشال: ' + $copies.Count + ' مجلد — نسخة احتياطية كاملة في: ' + $backupRoot) -ForegroundColor Green }
else { Write-Host '  اللي اتشال: صفر مجلد.' -ForegroundColor Green }
Write-Host ('  اللوج: ' + $logPath) -ForegroundColor Green
try {
  $now = (Get-Date).ToString('yyyy-MM-dd HH:mm')
  Set-Content -LiteralPath (Join-Path $target 'INSTALLED.txt') -Value ('MO PLUGIN ' + $got + ' - ' + $now) -Encoding UTF8
} catch { }
Log ('done installed=' + $got + ' target=' + $target + ' copies-left=' + $left.Count + ' log=' + $logPath)
Write-Host ''
Write-Host '  افتح فوتوشوب، وبعدها من Window > Extensions > MO PLUGIN.' -ForegroundColor Green
Write-Host ('  الرقم فوق في البانل لازم يبقى ' + $got + '.') -ForegroundColor Green
Write-Host ''
