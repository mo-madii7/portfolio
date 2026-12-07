$ErrorActionPreference = 'SilentlyContinue'

$ext = Join-Path $env:APPDATA 'Adobe\CEP\extensions'
$roots = @()

Get-ChildItem -LiteralPath $ext -Directory | Where-Object { $_.Name -like 'com.madih.*' } | ForEach-Object {
  if (Test-Path -LiteralPath (Join-Path $_.FullName 'jsx\host.jsx')) { $roots += $_.FullName }
}
if (Test-Path -LiteralPath 'D:\Adobe\jsx\host.jsx') { $roots += 'D:\Adobe' }

if ($roots.Count -eq 0) {
  Write-Host '  [x] No plugin copy found (no jsx\host.jsx).'
  exit 1
}

Write-Host '  Plugin copies found:'
foreach ($r in $roots) { Write-Host ('    ' + $r) }

$src = @()
foreach ($r in $roots) {
  $p = Join-Path $r 'library\fonts'
  if (Test-Path -LiteralPath $p) {
    $n = @(Get-ChildItem -LiteralPath $p -File | Where-Object { $_.Extension -eq '.ttf' -or $_.Extension -eq '.otf' }).Count
    if ($n -gt 0) { $src += [pscustomobject]@{ Path = $p; Count = $n } }
  }
}

$cep = Join-Path $env:APPDATA 'Adobe\CEP'
Get-ChildItem -LiteralPath $cep -Directory -Filter 'mo-plugin-backup-*' | ForEach-Object {
  $cands = @($_.FullName)
  Get-ChildItem -LiteralPath $_.FullName -Directory | ForEach-Object { $cands += $_.FullName }
  foreach ($c in $cands) {
    $p = Join-Path $c 'library\fonts'
    if (Test-Path -LiteralPath $p) {
      $n = @(Get-ChildItem -LiteralPath $p -File | Where-Object { $_.Extension -eq '.ttf' -or $_.Extension -eq '.otf' }).Count
      if ($n -gt 0) { $src += [pscustomobject]@{ Path = $p; Count = $n } }
    }
  }
}

if ($src.Count -eq 0) {
  Write-Host ''
  Write-Host '  [x] No library\fonts folder with fonts was found.'
  Write-Host '      The fonts were never downloaded. Press the fonts button in the panel first.'
  exit 1
}

Write-Host ''
Write-Host '  Font folders found:'
foreach ($s in $src) { Write-Host ('    ' + $s.Path + '   [' + $s.Count + ' fonts]') }

Write-Host ''
Write-Host '  Copying into every plugin copy...'
foreach ($r in $roots) {
  $dst = Join-Path $r 'library\fonts'
  if (-not (Test-Path -LiteralPath $dst)) { New-Item -ItemType Directory -Path $dst -Force | Out-Null }
  foreach ($s in $src) {
    if ($s.Path -ne $dst) {
      Get-ChildItem -LiteralPath $s.Path -File | Where-Object { $_.Extension -eq '.ttf' -or $_.Extension -eq '.otf' } | ForEach-Object {
        Copy-Item -LiteralPath $_.FullName -Destination $dst -Force
      }
    }
  }
  $n = @(Get-ChildItem -LiteralPath $dst -File | Where-Object { $_.Extension -eq '.ttf' -or $_.Extension -eq '.otf' }).Count
  Write-Host ('    ' + $dst + '   [' + $n + ' fonts]')
}

Write-Host ''
Write-Host '  Preparing the install folder...'
foreach ($r in $roots) {
  $fl = Join-Path $r 'fonts'
  if (-not (Test-Path -LiteralPath $fl)) { New-Item -ItemType Directory -Path $fl -Force | Out-Null }
  $lf = Join-Path $r 'library\fonts'
  if (Test-Path -LiteralPath $lf) {
    Get-ChildItem -LiteralPath $lf -File | Where-Object { $_.Extension -eq '.ttf' -or $_.Extension -eq '.otf' } | ForEach-Object {
      Copy-Item -LiteralPath $_.FullName -Destination $fl -Force
    }
  }
}

$first = $roots[0]
$bat = Join-Path $first 'fonts\install-fonts.bat'
if (-not (Test-Path -LiteralPath $bat)) {
  Write-Host ''
  Write-Host ('  [x] install-fonts.bat not found in ' + (Join-Path $first 'fonts'))
  exit 1
}

Write-Host ''
Write-Host ('  Installing from: ' + $bat)
Write-Host '  (a second window registers every font - let it finish)'
Write-Host ''
Start-Process -FilePath 'cmd.exe' -ArgumentList '/c', ('"' + $bat + '"') -Wait
Write-Host ''
Write-Host '  Done.'
