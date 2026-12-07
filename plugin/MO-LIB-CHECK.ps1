#Requires -Version 5.0
<#
  MO PLUGIN - فحص المكتبة (قراءة فقط، مش بيغيّر أي حاجة)
  بيدوّر على كل مكان ممكن تكون فيه ملفات المكتبة الحقيقية ويطبع تقرير.
  التقرير بيتحفظ في %TEMP%\mo-lib-report.txt
#>
$ErrorActionPreference = 'SilentlyContinue'
$script:rep = @()
function Add([string]$t) { $script:rep += $t; Write-Host $t }

$CATS = @('fonts','backgrounds','textures','overlays','elements','icons','_original-icons')

function VerOf([string]$dir) {
  $f = Join-Path $dir 'js\lib\mo-update.js'
  if (Test-Path -LiteralPath $f) {
    $t = Get-Content -LiteralPath $f -Raw
    if ($t -match "VERSION\s*=\s*'([0-9.]+)'") { return $Matches[1] }
  }
  return '?'
}

function CountLib([string]$dir) {
  $lib = Join-Path $dir 'library'
  if (-not (Test-Path -LiteralPath $lib)) { return $null }
  $line = @()
  $tot = 0
  $bytes = 0
  foreach ($c in $CATS) {
    $p = Join-Path $lib $c
    $n = 0
    if (Test-Path -LiteralPath $p) {
      $f = @(Get-ChildItem -LiteralPath $p -File -Recurse)
      $n = $f.Count
      $bytes += (($f | Measure-Object -Property Length -Sum).Sum)
    }
    $line += ($c + '=' + $n)
    $tot += $n
  }
  return @{ text = ($line -join '  '); total = $tot; mb = [math]::Round($bytes / 1MB, 1) }
}

Add '============================================='
Add ' MO PLUGIN - library check'
Add (' ' + (Get-Date).ToString('yyyy-MM-dd HH:mm'))
Add '============================================='
Add ''

$cands = @()
if ($env:APPDATA) { $cands += (Join-Path $env:APPDATA 'Adobe\CEP\extensions\com.madih.panel') }
if ($env:ProgramData) { $cands += (Join-Path $env:ProgramData 'Adobe\CEP\extensions\com.madih.panel') }
foreach ($base in @($env:ProgramFiles, ${env:ProgramFiles(x86)})) {
  if (-not $base) { continue }
  $adobe = Join-Path $base 'Adobe'
  if (Test-Path -LiteralPath $adobe) {
    Get-ChildItem -LiteralPath $adobe -Directory | Where-Object { $_.Name -like '*Photoshop*' } | ForEach-Object {
      $cands += (Join-Path $_.FullName 'Required\CEP\extensions\com.madih.panel')
    }
  }
}
# النسخ القديمة اللي سكربت الإصلاح شالها (مش اتمسحت، اتنقلت)
$cepRoot = ''
if ($env:APPDATA) { $cepRoot = Join-Path $env:APPDATA 'Adobe\CEP' }
if ($cepRoot -and (Test-Path -LiteralPath $cepRoot)) {
  Get-ChildItem -LiteralPath $cepRoot -Directory | Where-Object { $_.Name -like 'mo-plugin-backup-*' } | ForEach-Object {
    $bk = $_
    Get-ChildItem -LiteralPath $bk.FullName -Directory | ForEach-Object { $cands += $_.FullName }
  }
}

$userLibs = @()
if ($env:USERPROFILE) { $userLibs += (Join-Path $env:USERPROFILE 'Documents\DesignTool-Library') }

Add '--- plugin copies on this machine ---'
$seen = @{}
foreach ($d in $cands) {
  if ($seen[$d]) { continue }
  $seen[$d] = 1
  if (-not (Test-Path -LiteralPath $d)) { continue }
  $v = VerOf $d
  $c = CountLib $d
  Add ('  v' + $v + '  ' + $d)
  if ($c) { Add ('       ' + $c.text + '   => ' + $c.total + ' files, ' + $c.mb + ' MB') }
  else { Add '       (no library folder)' }
  $cfg = Join-Path $d 'library\config.json'
  if (Test-Path -LiteralPath $cfg) {
    $t = Get-Content -LiteralPath $cfg -Raw
    if ($t -match '"root"\s*:\s*"([^"]*)"') {
      $r = $Matches[1]
      if ($r) {
        $r = $r.Replace('%USERPROFILE%', $env:USERPROFILE)
        $r = $r.Replace('/', '\')
        Add ('       config.json root = ' + $r)
        $userLibs += $r
      }
    }
  }
}

Add ''
Add '--- your own library folders ---'
$seenL = @{}
foreach ($d in $userLibs) {
  if (-not $d -or $seenL[$d]) { continue }
  $seenL[$d] = 1
  if (-not (Test-Path -LiteralPath $d)) { Add ('  [not found] ' + $d); continue }
  $f = @(Get-ChildItem -LiteralPath $d -File -Recurse)
  $mb = [math]::Round((($f | Measure-Object -Property Length -Sum).Sum) / 1MB, 1)
  Add ('  FOUND  ' + $d + '   ' + $f.Count + ' files, ' + $mb + ' MB')
}

Add ''
Add '--- what the plugin shipped with (always there) ---'
Add '  icons=60  _original-icons=45  thumbs=609 (previews only)'
Add ''
Add '--- panel log (last lines) ---'
$lg = Join-Path $env:TEMP 'mo-write-check.log'
if (Test-Path -LiteralPath $lg) { Get-Content -LiteralPath $lg -Tail 10 | ForEach-Object { Add ('  ' + $_) } }
else { Add '  (no log)' }

$out = Join-Path $env:TEMP 'mo-lib-report.txt'
Add ''
Add ('report saved: ' + $out)
$script:rep -join "`r`n" | Set-Content -LiteralPath $out -Encoding UTF8
if ($args -contains '-Keep') { Read-Host 'اضغط Enter للخروج' | Out-Null }
