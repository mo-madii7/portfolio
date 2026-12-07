#Requires -Version 5.0
<#
  MO PLUGIN - إصلاح وتثبيت
  يتشغّل كأدمن. بيعمل أربع حاجات:
   1. بيلاقي كل نسخ البلجن اللي فوتوشوب ممكن يقراها، ويشيل (أو يعطّل) كل نسخة برّه AppData.
   2. بيقرا version.json من السيرفر، بينزّل النسخة اللي فيه (وبيتأكد من الحجم والبصمة)، ويفكّها ويدمجها في نسخة AppData (المكتبة والخطوط بتفضل مكانها).
   3. بيدي المستخدم الحالي صلاحية كاملة على مجلد البلجن.
   4. بيتأكد إن الكتابة شغالة، ويطبع سطر واحد في الآخر: تم — أو سبب الفشل.
  كل خطوة بتتكتب في %TEMP%\mo-write-check.log
#>

$ErrorActionPreference = 'Continue'
$BUNDLE = 'com.madih.panel'
$MANIFESTURL = 'https://mo-madii7.github.io/portfolio/plugin/version.json'
$SELFURL = 'https://mo-madii7.github.io/portfolio/plugin/MO-FIX.ps1'
$TAG = 'fix'

$logPath = ''
if ($env:TEMP) { $logPath = Join-Path $env:TEMP 'mo-write-check.log' }
elseif ($env:TMP) { $logPath = Join-Path $env:TMP 'mo-write-check.log' }
function Log([string]$m) {
  if (-not $logPath) { return }
  try { Add-Content -LiteralPath $logPath -Value ((Get-Date).ToString('o') + ' | ' + $TAG + ' | ' + $m) } catch { }
}

$KEEP = ($args -contains '-Keep')
function Finish([string]$msg, [string]$color) {
  Write-Host ''
  Write-Host ('  ' + $msg) -ForegroundColor $color
  Write-Host ''
  Log ('END: ' + $msg)
  if ($KEEP) { $null = Read-Host '  اضغط Enter للخروج' }
}
function Fail([string]$msg) {
  Finish ('فشل: ' + $msg) 'Red'
  return
}

function Is-Admin {
  try {
    return (New-Object Security.Principal.WindowsPrincipal([Security.Principal.WindowsIdentity]::GetCurrent())).IsInRole([Security.Principal.WindowsBuiltInRole]::Administrator)
  } catch { return $false }
}

# ---------- 0) لازم أدمن: بنرفع نفس السكربت ----------
if (-not (Is-Admin)) {
  Log 'not admin: relaunching elevated'
  Write-Host '  محتاج صلاحيات أدمن. هيفتح طلب صلاحيات — اضغط Yes.' -ForegroundColor Yellow
  $self = Join-Path $env:TEMP 'MO-FIX.ps1'
  try {
    Invoke-WebRequest -UseBasicParsing -Uri ($SELFURL + '?t=' + (Get-Date).Ticks) -OutFile $self
  } catch {
    $self = $PSCommandPath
  }
  if ($self -and (Test-Path -LiteralPath $self)) {
    Start-Process -FilePath 'powershell' -Verb RunAs -ArgumentList @('-NoProfile', '-ExecutionPolicy', 'Bypass', '-File', ('"' + $self + '"'), '-Keep') | Out-Null
  } else {
    Fail 'مش قادر أرفع الصلاحيات. شغّل PowerShell كـ Administrator والصق الأمر تاني.'
  }
  return
}

Write-Host ''
Write-Host '  MO PLUGIN - إصلاح وتثبيت' -ForegroundColor Cyan
Write-Host '  ------------------------' -ForegroundColor Cyan
Log ('start admin=yes log=' + $logPath)

try { [Net.ServicePointManager]::SecurityProtocol = [Net.SecurityProtocolType]::Tls12 } catch { }

# ---------- 1) الأماكن اللي فوتوشوب بيقرا منها ----------
function Get-Roots {
  $r = @()
  if ($env:APPDATA) { $r += (Join-Path $env:APPDATA 'Adobe\CEP\extensions') }
  if ($env:PROGRAMDATA) { $r += (Join-Path $env:PROGRAMDATA 'Adobe\CEP\extensions') }
  if ($env:ProgramFiles) { $r += (Join-Path $env:ProgramFiles 'Common Files\Adobe\CEP\extensions') }
  if (${env:ProgramFiles(x86)}) { $r += (Join-Path ${env:ProgramFiles(x86)} 'Common Files\Adobe\CEP\extensions') }
  foreach ($b in @($env:ProgramFiles, ${env:ProgramFiles(x86)})) {
    if (-not $b) { continue }
    Get-ChildItem -LiteralPath (Join-Path $b 'Adobe') -Directory -ErrorAction SilentlyContinue |
      Where-Object { $_.Name -like '*Photoshop*' } |
      ForEach-Object { $r += (Join-Path $_.FullName 'Required\CEP\extensions') }
  }
  return ($r | Where-Object { $_ } | Select-Object -Unique)
}

# نسخة = مجلد فيه CSXS\manifest.xml بيعلن نفس الـ bundle id
function Find-Copies {
  $out = @()
  foreach ($root in (Get-Roots)) {
    if (-not (Test-Path -LiteralPath $root)) { continue }
    Get-ChildItem -LiteralPath $root -Directory -ErrorAction SilentlyContinue | ForEach-Object {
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

$appdataRoot = ''
if ($env:APPDATA) { $appdataRoot = Join-Path $env:APPDATA 'Adobe\CEP\extensions' }
$target = ''
if ($appdataRoot) { $target = Join-Path $appdataRoot $BUNDLE }

$all = @(Find-Copies)
if ($all.Count -eq 0) { Log 'copies found: none' }
foreach ($c in $all) { Log ('copy found: ' + $c) }

$keep = @()
$kill = @()
foreach ($c in $all) {
  if ($appdataRoot -and ($c.TrimEnd('\') -ieq $target.TrimEnd('\'))) { $keep += $c }
  elseif ($appdataRoot -and ($c -like ($appdataRoot + '\*'))) { $keep += $c }   # نسخة تانية جوه AppData: بنسيبها
  else { $kill += $c }
}

# ---------- 1b) فوتوشوب لازم يكون مقفول ----------
$procs = @(Get-Process -Name 'Photoshop', 'CEPHtmlEngine' -ErrorAction SilentlyContinue)
if ($procs.Count -gt 0) {
  Write-Host '  فوتوشوب شغال — لازم يقفل عشان الملفات تتكتب.' -ForegroundColor Yellow
  $ans = Read-Host '  أقفله دلوقتي؟ (y/n)'
  if ($ans -match '^(y|Y|yes|نعم)') {
    foreach ($p in $procs) { try { Stop-Process -Id $p.Id -Force -ErrorAction Stop } catch { } }
    Start-Sleep -Seconds 3
    Log 'photoshop closed'
  } else {
    Fail 'فوتوشوب شغال. اقفله وشغّل الأمر تاني.'
    return
  }
}

# ---------- 2) إزالة/تعطيل كل نسخة برّه AppData ----------
$stamp = (Get-Date).ToString('yyyyMMdd-HHmmss')
$backupRoot = ''
if ($env:APPDATA) { $backupRoot = Join-Path $env:APPDATA ('Adobe\CEP\mo-plugin-backup-' + $stamp) }
$removed = 0
$disabled = 0
$stuck = @()
if ($kill.Count -gt 0) {
  if ($backupRoot) { try { New-Item -ItemType Directory -Force -Path $backupRoot | Out-Null } catch { } }
  $i = 0
  foreach ($c in $kill) {
    $i++
    $ok = $false
    if ($backupRoot) {
      $dest = Join-Path $backupRoot (('{0}-{1}' -f $i, (Split-Path -Leaf $c)))
      try { Move-Item -LiteralPath $c -Destination $dest -Force -ErrorAction Stop; $ok = $true; $removed++; Log ('removed ' + $c + ' -> ' + $dest); Write-Host ('  اتشال: ' + $c) -ForegroundColor Green } catch { $why = $_.Exception.Message }
    }
    if (-not $ok) {
      # مش قادر أنقله: بنعطّله بإعادة تسمية المانيفست، فوتوشوب مش هيلاقي إضافة بالاسم ده
      try {
        $mf = Join-Path $c 'CSXS\manifest.xml'
        if (Test-Path -LiteralPath $mf) {
          Rename-Item -LiteralPath $mf -NewName 'manifest.xml.disabled' -Force -ErrorAction Stop
          $ok = $true; $disabled++
          Log ('disabled ' + $c + ' (manifest renamed)')
          Write-Host ('  اتعطّلت: ' + $c) -ForegroundColor Yellow
        }
      } catch { }
    }
    if (-not $ok) { $stuck += $c; Log ('could not remove or disable: ' + $c) }
  }
}

if ($stuck.Count -gt 0) {
  Fail ('مقدرتش أشيل أو أعطّل: ' + ($stuck -join ' ; ') + ' — اقفل فوتوشوب وشغّل الأمر تاني.')
  return
}

# ---------- 4) تنزيل آخر نسخة وفكّها ----------
$tmp = Join-Path $env:TEMP ('mo-fix-' + $stamp)
try { New-Item -ItemType Directory -Force -Path $tmp | Out-Null } catch { Fail 'مش قادر أعمل مجلد مؤقت في %TEMP%'; return }
$zip = Join-Path $tmp 'code.zip'

# آخر نسخة بتتقرا من version.json — مفيش لينك نسخة مثبّت في السكربت
Write-Host '  بيقرا آخر إصدار من السيرفر...' -ForegroundColor Cyan
$man = $null
for ($attempt = 1; $attempt -le 3 -and -not $man; $attempt++) {
  try {
    $raw = (Invoke-WebRequest -UseBasicParsing -Uri ($MANIFESTURL + '?t=' + (Get-Date).Ticks) -TimeoutSec 60).Content
    $man = $raw | ConvertFrom-Json
  } catch { Log ('manifest try ' + $attempt + ' failed: ' + $_.Exception.Message); Start-Sleep -Seconds 2 }
}
if (-not $man -or -not $man.zip -or -not $man.version) {
  Fail 'مش قادر أقرا version.json من السيرفر، فمش هنزّل حاجة عشان منرجعش لنسخة قديمة. اتأكد من النت وجرّب تاني.'
  return
}
$ZIPURL = [string]$man.zip
$wantVer = [string]$man.version
$wantSha = ([string]$man.sha256).ToLower()
$wantSize = 0
try { $wantSize = [int]$man.size } catch { }
Log ('manifest version=' + $wantVer + ' size=' + $wantSize + ' zip=' + $ZIPURL)

Write-Host ('  بينزّل النسخة ' + $wantVer + '...') -ForegroundColor Cyan
$got = $false
for ($attempt = 1; $attempt -le 3 -and -not $got; $attempt++) {
  try {
    Invoke-WebRequest -UseBasicParsing -Uri ($ZIPURL + '?t=' + (Get-Date).Ticks) -OutFile $zip -TimeoutSec 180
    $len = (Get-Item -LiteralPath $zip).Length
    if ($len -lt 50000) { throw ('الملف صغير (' + $len + ' بايت)') }
    if ($wantSize -gt 0 -and $len -ne $wantSize) { throw ('الحجم ' + $len + ' مش زي اللي في version.json (' + $wantSize + ')') }
    if ($wantSha) {
      $gotSha = (Get-FileHash -LiteralPath $zip -Algorithm SHA256).Hash.ToLower()
      if ($gotSha -ne $wantSha) { throw ('البصمة مختلفة: ' + $gotSha) }
    }
    $got = $true
  } catch { Log ('download try ' + $attempt + ' failed: ' + $_.Exception.Message); Start-Sleep -Seconds 2 }
}
if (-not $got) { Fail ('تنزيل ' + $wantVer + ' فشل أو الملف مش مطابق للي في version.json. اتأكد من النت وجرّب تاني.'); return }
Log ('downloaded ' + $zip + ' ' + (Get-Item -LiteralPath $zip).Length + ' bytes version=' + $wantVer)

$src = Join-Path $tmp 'x'
try {
  Expand-Archive -LiteralPath $zip -DestinationPath $src -Force -ErrorAction Stop
} catch {
  try {
    Add-Type -AssemblyName System.IO.Compression.FileSystem
    [IO.Compression.ZipFile]::ExtractToDirectory($zip, $src)
  } catch { Fail 'فك الضغط فشل'; return }
}
$panel = Join-Path $src $BUNDLE
if (-not (Test-Path -LiteralPath (Join-Path $panel 'CSXS\manifest.xml'))) { Fail 'الملف اللي نزل مش نسخة بلاجن صالحة'; return }

# ---------- 5) دمج فوق نسخة AppData (المكتبة والخطوط بتفضل) ----------
if (-not $target) { Fail 'مش لاقي مجلد AppData'; return }
try { New-Item -ItemType Directory -Force -Path $target | Out-Null } catch { Fail ('مش قادر أعمل ' + $target); return }
if (Test-Path -LiteralPath (Join-Path $target 'CSXS\manifest.xml')) {
  if ($backupRoot) {
    try { Copy-Item -LiteralPath $target -Destination (Join-Path $backupRoot ('0-' + $BUNDLE + '-before')) -Recurse -Force -ErrorAction Stop; Log 'backup of the AppData copy taken' } catch { Log ('backup of the AppData copy failed: ' + $_.Exception.Message) }
  }
}
$files = @(Get-ChildItem -LiteralPath $panel -Recurse -Force)
foreach ($f in $files) {
  $rel = $f.FullName.Substring($panel.Length).TrimStart('\')
  $dst = Join-Path $target $rel
  if ($f.PSIsContainer) {
    if (-not (Test-Path -LiteralPath $dst)) { try { New-Item -ItemType Directory -Force -Path $dst | Out-Null } catch { } }
  } else {
    $dir = Split-Path -Parent $dst
    if (-not (Test-Path -LiteralPath $dir)) { try { New-Item -ItemType Directory -Force -Path $dir | Out-Null } catch { } }
    try { Copy-Item -LiteralPath $f.FullName -Destination $dst -Force -ErrorAction Stop }
    catch { Fail ('مش قادر أكتب ' + $rel + ' — غالبًا فوتوشوب لسه ماسك الملف. اقفله وشغّل الأمر تاني.'); return }
  }
}
Log ('merged ' + $files.Count + ' items into ' + $target)

# ---------- 6) الصلاحيات ----------
$who = "$env:USERDOMAIN\$env:USERNAME"
& takeown /F "$target" /R /D Y 2>$null | Out-Null
& icacls "$target" /grant "${who}:(OI)(CI)F" /T /C 2>$null | Out-Null
$icOk = ($LASTEXITCODE -eq 0)
Log ('icacls grant ' + $who + ': ' + $(if ($icOk) { 'ok' } else { 'failed' }))

# ---------- 7) تأكيد الكتابة ----------
$writeOk = $false
$why = ''
try {
  $probe = Join-Path $target '.mo-write-test'
  Set-Content -LiteralPath $probe -Value 'ok' -Encoding ASCII -ErrorAction Stop
  if (Test-Path -LiteralPath $probe) { Remove-Item -LiteralPath $probe -Force -ErrorAction Stop; $writeOk = $true }
} catch { $writeOk = $false; $why = $_.Exception.Message }
Log ('write-check target=' + $target + ' result=' + $(if ($writeOk) { 'OK' } else { 'FAIL ' + $why }))

# ---------- 8) نسخة البناء اللي اتثبتت ----------
$build = '?'
try {
  $t = Get-Content -Raw -LiteralPath (Join-Path $target 'js\panel.js')
  if ($t -match 'PANEL_BUILD\s*=\s*[^0-9]*([0-9]+\.[0-9]+\.[0-9]+)') { $build = $matches[1] }
} catch { }

if ($wantVer -and $build -ne $wantVer) { Log ('build mismatch: installed=' + $build + ' expected=' + $wantVer) }
$left = @(Find-Copies)
$outside = @($left | Where-Object { -not ($appdataRoot -and ($_ -like ($appdataRoot + '\*'))) })
foreach ($l in $left) { Log ('copy after install: ' + $l) }

if (-not $writeOk) {
  Finish ('فشل: النسخة اتركبت بس الكتابة على المجلد لسه ممنوعة (' + $why + '). المسار: ' + $target) 'Red'
  return
}
if ($outside.Count -gt 0) {
  Finish ('تم — البلاجن ' + $build + ' في ' + $target + ' بس لسه فيه نسخة تانية: ' + ($outside -join ' ; ')) 'Yellow'
  return
}
Finish ('تم — البلاجن ' + $build + ' في ' + $target + '، ومفيش نسخة تانية، والكتابة شغالة. اقفل فوتوشوب وافتحه، وبعدها Window > Extensions > MO PLUGIN.') 'Green'
Write-Host ('  اللوج: ' + $logPath) -ForegroundColor Cyan
Log ('DONE: ' + $build + ' at ' + $target + ' removed=' + $removed + ' disabled=' + $disabled)
