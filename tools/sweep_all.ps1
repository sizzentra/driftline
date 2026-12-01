# The checks from one command, in an invisible browser, on the test saves kept in git (Foundation F1, 2026-11-26; quick and full, 2026-11-30).
#   powershell -ExecutionPolicy Bypass -File tools/sweep_all.ps1            QUICK: only what the uncommitted changes can affect (the default while working)
#   powershell -ExecutionPolicy Bypass -File tools/sweep_all.ps1 -Full      FULL: every part, every size, saves new, mid and heavy (before a publish to players or a release)
#   powershell -ExecutionPolicy Bypass -File tools/sweep_all.ps1 -Only gate,qa [-Saves mid] [-For pc|phones]   exactly those parts
# Quick picks from the changed files: PC-only files test PC, phone files test the phones, shared files both; any code runs the gate, start-up and the
# test suite, and the content check at the director's two sizes; a water's scene file adds that water's map check. One save (mid).
# On several saves the simulations run on the first save only; the others run the screen tests (?qalayout). Reports: tools/shots/sweep_<save>.json.
# Exit code 0 only when no check failed (held findings do not fail a run). -Together runs the saves side by side; -Build builds first.
param([string[]]$Saves = @(), [string[]]$Only = @(), [string]$For = '', [switch]$Full, [switch]$Together, [switch]$Build, [switch]$NoAndroid, [int]$TimeoutMin = 60)
. (Join-Path $PSScriptRoot 'headless.ps1')
$Saves = @($Saves | ForEach-Object { $_ -split ',' } | Where-Object { $_ })   # "new,mid" arrives as one word when the script is started with -File
$Only = @($Only | ForEach-Object { $_ -split ',' } | Where-Object { $_ })
$extra = ''
if (-not $Full -and -not $Only.Count) {
  # QUICK: decide from what changed (uncommitted and untracked files)
  Push-Location $script:Root
  $changed = @(git diff --name-only HEAD) + @(git ls-files --others --exclude-standard)
  Pop-Location
  $src = @($changed | Where-Object { $_ -like 'src/*' })
  $Only = @('gate','boot')
  if ($src.Count) {
    $Only += 'qa'; $Only += 'content'; $extra += '&main'
    $pcOnly = @($src | Where-Object { $_ -notlike 'src/pc/*' }).Count -eq 0
    $phOnly = @($src | Where-Object { $_ -notlike 'src/mobile/*' -and $_ -notlike 'src/android/*' -and $_ -notlike 'src/ios/*' }).Count -eq 0
    if (-not $For) { if ($pcOnly) { $For = 'pc' } elseif ($phOnly) { $For = 'phones' } }
    $fileToWater = @{ maple = 'blossom' }   # a scene file named after the water's new name keeps the water's old id (Maplewoods = blossom)
    $waters = @($src | Where-Object { $_ -match '^src/w_([a-z0-9]+)\.js$' -and $Matches[1] -ne 'wardrobe' } | ForEach-Object { $w = $Matches[1]; if ($fileToWater.ContainsKey($w)) { $fileToWater[$w] } else { $w } })
    if ($waters.Count -eq 1) { $Only += 'maps'; $extra += '&water=' + $waters[0] } elseif ($waters.Count -gt 1) { $Only += 'maps' }
  }
  if (-not $Saves.Count) { $Saves = @('mid') }
  Write-Host ("QUICK check from {0} changed file(s): {1}{2}" -f $changed.Count, ($Only -join ','), $(if ($For) { " ($For only)" } else { '' }))
}
if (-not $Saves.Count) { $Saves = @('new','mid','heavy') }
if ($For) { $extra += '&for=' + $For }
if ($Build) { & powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $script:Root 'build.ps1') -Preview | Select-Object -Last 1 }
$srv = Start-ServerIfNeeded
$q = 'go'; if (-not $NoAndroid) { $q += '&android' }; if ($Only.Count) { $q += '&only=' + ($Only -join ',') }; $q += $extra
$t0 = Get-Date; $bad = 0
function Show-Result([string]$s, $h, $done) {
  if (-not $done) { Write-Host "FAIL  $s : no report within $TimeoutMin minutes"; return 1 }
  $r = Read-Json $h.file
  $word = if ($r.failed) { 'FAIL ' } else { 'PASS ' }
  Write-Host "$word $s : $($r.checks) checks, $($r.failed) failed, $($r.held) held, $($r.minutes) min, build $($r.stamp)"
  foreach ($x in $r.results) { if ($x.ok -eq $false) { Write-Host "        $($x.sec) / $($x.name): $($x.detail)"; foreach ($y in $x.list) { if ($y -notmatch '  \[(held|shelved):') { Write-Host "            $y" } } } }
  if ($r.failed) { return 1 } else { return 0 }
}
$first = $Saves[0]
function Url-For([string]$s) { $u = "http://localhost:8766/next/sweep.html?$q&save=$s"; if ($s -ne $first) { $u += '&qalayout' }; return $u }
if ($Together) {
  $hs = @{}; foreach ($s in $Saves) { $hs[$s] = Start-Page (Url-For $s) "sweep_$s" }
  $done = Wait-Reports @($hs.Values) $TimeoutMin
  foreach ($s in $Saves) { Stop-Page $hs[$s]; $bad += Show-Result $s $hs[$s] ([bool]($done | Where-Object { $_.file -eq $hs[$s].file })) }
} else {
  foreach ($s in $Saves) { $h = Start-Page (Url-For $s) "sweep_$s"; $done = Wait-Reports @($h) $TimeoutMin; Stop-Page $h; $bad += Show-Result $s $h ([bool]$done.Count) }
}
if ($srv) { try { Stop-Process -Id $srv.Id -Force } catch {} }
Write-Output ("Total: {0:N1} minutes" -f ((Get-Date) - $t0).TotalMinutes)
if ($bad) { exit 1 } else { exit 0 }
