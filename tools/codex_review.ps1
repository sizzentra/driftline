# Codex review: an independent, READ-ONLY review of Claude's changes by the Codex CLI (ChatGPT plan sign-in, never an API key).
# Used by the codex-review skill (.claude/skills/codex-review/SKILL.md). It changes nothing in the project except writing the review
# result to docs/reviews/codex/.
#
#   Review a change:  powershell -ExecutionPolicy Bypass -File tools/codex_review.ps1 -Task "what the change does" [-Level standard|critical]
#                       [-Round 1..3] [-Files src/a.js,src/b.js] [-Context src/c.js] [-Previous docs/reviews/codex/<log>.md] [-DryRun]
#   Audit a system:   ... -Audit -Task "what the system is" -Files <the system's files> [-Context <data and helpers>]
#
# Codex sees ONLY what this script puts into its prompt (built in %TEMP%, a copy kept as prompt_sent.txt): a condensed project context
# (tools/codex_review/context.md; CRITICAL adds the full CLAUDE.md and docs/SYSTEMS_MAP.md, an audit adds SYSTEMS_MAP.md), the diff,
# full copies of the files under review, the callers of every function the change touches (CALLERS.md, a few lines each) and any
# -Context files, all redacted. Build output, test apps, images, archives, settings and anything that looks like a secret are never sent.
# Every command Codex tries is blocked (read-only sandbox, no approvals), so it reads nothing on its own.
# Exit codes: 0 review done (read the findings), 1 refused or failed, 3 Codex usage limit reached (stop and tell the director).
param(
  [Parameter(Mandatory=$true)][string]$Task,
  [ValidateSet('standard','critical')][string]$Level = 'standard',
  [int]$Round = 1,
  [string[]]$Files,
  [string[]]$Context,
  [string]$Previous,
  [string]$Model,
  [switch]$Audit,
  [switch]$DryRun
)
$ErrorActionPreference = 'Continue'   # codex and git write normal messages to stderr; failures are checked by exit code below
$repo = Split-Path $PSScriptRoot -Parent
$codexExe = Join-Path $env:LOCALAPPDATA 'Programs\OpenAI\Codex\bin\codex.exe'
$maxRounds = $(if($Level -eq 'critical'){3}else{1})
$kind = $(if($Audit){'audit'}else{$Level})
if($Round -lt 1 -or $Round -gt $maxRounds){ Write-Output "REFUSED: round $Round is past the limit for a $Level review ($maxRounds). Stop and report to the director."; exit 1 }
if($Round -gt 1 -and -not $Previous){ Write-Output 'REFUSED: rounds 2 and 3 need -Previous (the log with the earlier findings and your answer to each).'; exit 1 }
if($Audit -and (-not $Files -or $Files.Count -eq 0)){ Write-Output 'REFUSED: an audit needs -Files (the files of the system to audit).'; exit 1 }
if(-not (Test-Path $codexExe)){ Write-Output "REFUSED: Codex CLI not found at $codexExe"; exit 1 }

# ---- sign-in must be the ChatGPT plan, never an API key
if($env:OPENAI_API_KEY -or $env:CODEX_API_KEY){ Write-Output 'REFUSED: an OpenAI API key is set in the environment; reviews must use the ChatGPT plan only.'; exit 1 }
$status = (& $codexExe login status 2>&1 | Out-String).Trim()
if($status -notmatch 'ChatGPT'){ Write-Output "REFUSED: Codex is not signed in with ChatGPT ($status). The director signs in with: codex login"; exit 1 }

Push-Location $repo
try {
  # ---- paths: made repository-relative from their full path, so ./site/x or ..\ cannot slip past the filters (Codex review, F3)
  $repoFull = [IO.Path]::GetFullPath($repo).TrimEnd('\') + '\'
  function Get-RepoPaths($list){
    $out = @($list | ForEach-Object { ($_ -split ',') } | ForEach-Object { $_.Trim() } | Where-Object { $_ } | ForEach-Object {
      $full = [IO.Path]::GetFullPath((Join-Path $repo $_))
      if(-not $full.StartsWith($repoFull, [StringComparison]::OrdinalIgnoreCase)){ "OUTSIDE:$_" } else { $full.Substring($repoFull.Length).Replace('\','/') } } | Select-Object -Unique)
    $bad = @($out | Where-Object { $_ -like 'OUTSIDE:*' })
    if($bad.Count){ Write-Output ("REFUSED: these paths are outside the repository: " + (($bad | ForEach-Object { $_.Substring(8) }) -join ', ')); exit 1 }
    return ,$out }
  $blockDir  = '^(site|testapps|desktop/dist|tools/shots|art|docs/reference|docs/reviews/data|node_modules|\.git|\.claude)/'
  $blockName = '(?i)(secret|token|credential|password|\.env$|auth\.json|\.pem$|\.pfx$|\.key$|id_rsa|\.p12$|settings(\.local)?\.json$)'
  $okExt     = '(?i)\.(js|ps1|html|css|md|json|txt|csv|cs|toml)$'
  $skipped = @()
  function Test-Sendable($f){   # returns $null when the file may be sent, else the reason
    if($f -match $blockDir){ return 'generated or reference folder' }
    if($f -match $blockName){ return 'looks like a secret or settings file' }
    if($f -notmatch $okExt){ return 'not a source or text file' }
    if(-not (Test-Path -LiteralPath $f)){ return 'missing' }
    if((Get-Item -LiteralPath $f).Length -gt 400KB){ return 'larger than 400 KB' }
    return $null }

  if(-not $Files -or $Files.Count -eq 0){ $Files = @(git diff --name-only HEAD) + @(git ls-files --others --exclude-standard) }
  $Files = Get-RepoPaths $Files
  $review = @(); $deleted = @()
  foreach($f in $Files){
    if(-not $Audit -and -not (Test-Path -LiteralPath $f) -and $f -notmatch $blockDir -and $f -notmatch $blockName -and $f -match $okExt){ $deleted += $f; continue }   # deleted: in the diff only (F5)
    $why = Test-Sendable $f; if($why){ $skipped += "$f ($why)" } else { $review += $f } }
  if($review.Count + $deleted.Count -eq 0){ Write-Output 'REFUSED: no reviewable source files.'; if($skipped){ $skipped | ForEach-Object { "  skipped: $_" } }; exit 1 }
  $ctxFiles = @()
  if($Context){ foreach($f in (Get-RepoPaths $Context)){ if($review -contains $f){ continue }; $why = Test-Sendable $f; if($why){ $skipped += "$f (context: $why)" } else { $ctxFiles += $f } } }

  # ---- redaction: gift codes, tokens and keys never leave this computer. The gift codes are read from the gift files themselves
  # (old and new version, however they are formatted) and replaced as plain strings everywhere, in encoded and decoded form; the
  # finished prompt is then checked for them and the run refused if one is left (Codex review, F1/F2: fail closed).
  $SECRETS = New-Object Collections.Generic.List[string]
  foreach($gf in 'src/d10_lily.js','src/d11_pair.js'){
    $texts = @(); if(Test-Path $gf){ $texts += [IO.File]::ReadAllText((Join-Path $repo $gf)) }; $texts += (git show "HEAD:$gf" 2>$null | Out-String)
    foreach($tx in $texts){ foreach($m in [regex]::Matches($tx, "btoa\s*\([^)]*\)\s*[!=]==?\s*['""``]([A-Za-z0-9+/]{4,}={0,2})['""``]")){ $enc = $m.Groups[1].Value
      if(-not $SECRETS.Contains($enc)){ $SECRETS.Add($enc) }
      try { $dec = [Text.Encoding]::ASCII.GetString([Convert]::FromBase64String($enc)); if($dec.Length -ge 4 -and -not $SECRETS.Contains($dec)){ $SECRETS.Add($dec) } } catch { } } } }
  if($SECRETS.Count -lt 2){ Write-Output "REFUSED: could not find the gift codes to redact (found $($SECRETS.Count)); the gift files changed shape, update the redaction in tools/codex_review.ps1 first."; exit 1 }
  function Hide-Secrets([string]$text){
    foreach($s in $SECRETS){ $text = [regex]::Replace($text, [regex]::Escape($s), '[REDACTED gift code]', 'IgnoreCase') }
    $text = [regex]::Replace($text, '\b(gh[pousr]_[A-Za-z0-9]{20,}|github_pat_[A-Za-z0-9_]{20,}|sk-[A-Za-z0-9_\-]{20,}|sk-ant-[A-Za-z0-9_\-]{20,}|AKIA[0-9A-Z]{16})\b', '[REDACTED key]')
    return $text }

  # ---- the review folder (outside the repository), unique per run (F7)
  $stamp = (Get-Date -Format 'yyyy-MM-dd_HHmmss') + '_' + [guid]::NewGuid().ToString('N').Substring(0,6)
  $bundle = Join-Path $env:TEMP ("driftline-codex-review\$stamp")
  New-Item -ItemType Directory (Join-Path $bundle 'files') | Out-Null
  New-Item -ItemType Directory (Join-Path $bundle 'context') | Out-Null
  $utf8 = New-Object Text.UTF8Encoding $false
  function Put($name, $text){ [IO.File]::WriteAllText((Join-Path $bundle $name), (Hide-Secrets $text), $utf8) }
  function Copy-In($sub, $f){ $dest = Join-Path $bundle ($sub + '\' + $f.Replace('/','\')); New-Item -ItemType Directory -Force (Split-Path $dest -Parent) | Out-Null
    [IO.File]::WriteAllText($dest, (Hide-Secrets ([IO.File]::ReadAllText((Join-Path $repo $f)))), $utf8) }
  Put 'INSTRUCTIONS.md' ([IO.File]::ReadAllText((Join-Path $PSScriptRoot 'codex_review\prompt.md')))
  Put 'CONTEXT.md' ([IO.File]::ReadAllText((Join-Path $PSScriptRoot 'codex_review\context.md')))
  if($Level -eq 'critical'){ Put 'RULES.md' ([IO.File]::ReadAllText((Join-Path $repo 'CLAUDE.md'))) }
  if($Level -eq 'critical' -or $Audit){ Put 'SYSTEMS_MAP.md' ([IO.File]::ReadAllText((Join-Path $repo 'docs\SYSTEMS_MAP.md'))) }
  $diff = ''
  if(-not $Audit){
    $tracked = @(git ls-files -- $review) + $deleted
    if($tracked.Count){ $diff = (git -c core.quotepath=off diff -U12 HEAD -- $tracked | Out-String) }   # 12 lines of surrounding code per change
    foreach($f in $review){ if($tracked -notcontains $f){ $diff += "`n=== NEW FILE (not in git yet): $f; full text in files/$f ===`n" } }
    Put 'changes.diff' $diff
  }
  foreach($f in $review){ Copy-In 'files' $f }
  foreach($f in $ctxFiles){ Copy-In 'context' $f }

  # ---- callers: for every function the change defines or edits, where the rest of src/ calls it (a few lines each), so Codex sees
  # how the change interacts with other systems without receiving whole files
  if(-not $Audit -and $diff){
    $names = New-Object Collections.Generic.List[string]
    foreach($m in [regex]::Matches($diff, '(?m)^(?:[+\-].*?\bfunction\s+([A-Za-z_$][\w$]*)|@@[^@]*@@.*?\bfunction\s+([A-Za-z_$][\w$]*)|[+\-].*?stepOn\(\s*''([A-Za-z_$][\w$]*)'')')){
      foreach($g in 1..3){ $v = $m.Groups[$g].Value; if($v -and $v.Length -ge 4 -and -not $names.Contains($v)){ $names.Add($v) } } }
    $cb = New-Object Text.StringBuilder; $shown = 0
    foreach($nm in ($names | Select-Object -First 25)){
      $esc = [regex]::Escape($nm)
      $pat = '(^|[^A-Za-z0-9_$.])' + $esc + '\s*\(|stepOn\(\s*''' + $esc + ''''
      $hits = @(git grep -n -E $pat -- 'src/*.js' 'src/**/*.js' 2>$null | Where-Object { $_ -notmatch ('function\s+' + $esc + '\s*\(') } | Select-Object -First 15)
      if(-not $hits.Count){ continue }
      [void]$cb.Append("`n## $nm (" + $hits.Count + " call sites shown, at most 15)`n")
      foreach($h in $hits){ $line = $h; if($line.Length -gt 300){ $line = $line.Substring(0,300) + ' ...' }; [void]$cb.Append($line).Append("`n"); $shown++ } }
    if($shown){ Put 'CALLERS.md' ("# Call sites in src/ of the functions this change touches`nFormat: file:line:code (long lines cut at 300 characters).`n" + $cb.ToString()) }
  }

  if($Previous){ # only a review log of this tool (F1)
    $prevFull = [IO.Path]::GetFullPath((Join-Path $repo $Previous)); $logDir = [IO.Path]::GetFullPath((Join-Path $repo 'docs\reviews\codex')) + '\'
    if(-not ($prevFull.StartsWith($logDir, [StringComparison]::OrdinalIgnoreCase) -and $prevFull -like '*.md' -and (Test-Path -LiteralPath $prevFull))){ Remove-Item -Recurse -Force $bundle; Write-Output 'REFUSED: -Previous must be an existing .md review log in docs/reviews/codex/.'; exit 1 }
    Put 'PREVIOUS.md' ([IO.File]::ReadAllText($prevFull)) }
  $what = $(if($Audit){"This is an AUDIT of existing code: there is no diff. Review the files under files/ as they are. Report only, change nothing."}else{"Review level: $Level. Round $Round of at most $maxRounds."})
  $taskText = "# Task`n$Task`n`n$what`n`nFiles under review:`n" + (($review | ForEach-Object { "- $_" }) -join "`n") + "`n" + (($deleted | ForEach-Object { "- $_ (deleted)" }) -join "`n") + "`n"
  if($ctxFiles.Count){ $taskText += "`nContext only (not under review; read to understand how the reviewed code is used):`n" + (($ctxFiles | ForEach-Object { "- $_" }) -join "`n") + "`n" }
  Put 'TASK.md' $taskText
  $size = (Get-ChildItem $bundle -Recurse -File | Measure-Object Length -Sum).Sum
  $cap = $(if($Audit){900KB}else{600KB})
  if($size -gt $cap){ Remove-Item -Recurse -Force $bundle; Write-Output ("REFUSED: the review folder is {0:N0} KB (limit {1:N0} KB); pass fewer -Files or -Context." -f ($size/1KB),($cap/1KB)); exit 1 }
} finally { Pop-Location }

Write-Output ("Review folder: $bundle ({0:N0} KB)" -f ($size/1KB))
$review | ForEach-Object { "  reviewing: $_" }
$ctxFiles | ForEach-Object { "  context:   $_" }
$skipped | ForEach-Object { "  skipped:   $_" }
if(Test-Path (Join-Path $bundle 'CALLERS.md')){ "  callers:   CALLERS.md ($shown call sites)" }

# ---- the prompt: instructions, then every file inline (Codex needs to run no command); refused if a secret survived
$order = @('TASK.md','CONTEXT.md','RULES.md','SYSTEMS_MAP.md','PREVIOUS.md','changes.diff','CALLERS.md')
$sb = New-Object Text.StringBuilder
[void]$sb.Append([IO.File]::ReadAllText((Join-Path $bundle 'INSTRUCTIONS.md'))).Append("`n`nReturn only the JSON the output schema asks for.`n")
foreach($name in $order){ $pth = Join-Path $bundle $name; if(Test-Path $pth){ [void]$sb.Append("`n===== FILE: $name =====`n").Append([IO.File]::ReadAllText($pth)) } }
foreach($sub in 'files','context'){ foreach($fi in (Get-ChildItem (Join-Path $bundle $sub) -Recurse -File)){ $rel = $sub + '/' + $fi.FullName.Substring((Join-Path $bundle $sub).Length + 1).Replace('\','/')
  [void]$sb.Append("`n===== FILE: $rel =====`n").Append([IO.File]::ReadAllText($fi.FullName)) } }
$promptText = $sb.ToString()
foreach($s in $SECRETS){ if($promptText.IndexOf($s, [StringComparison]::OrdinalIgnoreCase) -ge 0){ Remove-Item -Recurse -Force $bundle; Write-Output 'REFUSED: a gift code survived redaction; nothing was sent.'; exit 1 } }
$promptFile = Join-Path $bundle 'prompt_sent.txt'; [IO.File]::WriteAllText($promptFile, $promptText, (New-Object Text.UTF8Encoding $false))
Write-Output ("Prompt: {0:N0} KB (about {1:N0}k tokens), copy in prompt_sent.txt" -f ($promptText.Length/1KB),($promptText.Length/4000))
if($DryRun){ Write-Output 'Dry run: Codex not started.'; exit 0 }

# ---- run Codex: read-only sandbox, ChatGPT sign-in only, nothing saved between runs; deeper thinking for critical reviews and audits
$effort = $(if($Level -eq 'critical' -or $Audit){'high'}else{'medium'})
$outDir = Join-Path $repo 'docs\reviews\codex'; New-Item -ItemType Directory -Force $outDir | Out-Null
$result = Join-Path $bundle 'result.json'; $log = Join-Path $bundle 'codex.log'
$codexArgs = @('exec','--cd',$bundle,'--skip-git-repo-check','--sandbox','read-only','--ephemeral',
  '-c','forced_login_method="chatgpt"','-c','approval_policy="never"','-c',"model_reasoning_effort=`"$effort`"",
  '--output-schema',(Join-Path $PSScriptRoot 'codex_review\schema.json'),'--output-last-message',$result)
if($Model){ $codexArgs += @('--model',$Model) }
$codexArgs += '-'
$t0 = Get-Date
$OutputEncoding = New-Object Text.UTF8Encoding $false
Get-Content -Raw -Encoding UTF8 $promptFile | & $codexExe @codexArgs *> $log
$code = $LASTEXITCODE
$secs = [int]((Get-Date) - $t0).TotalSeconds
$logText = $(if(Test-Path $log){ [IO.File]::ReadAllText($log) } else { '' })
# the log echoes the prompt (which quotes this script); only Codex's own error lines decide whether a limit was hit (Codex review, F4)
$own = New-Object Collections.Generic.List[string]; $inPrompt = $false
foreach($ln in ($logText -split "`r?`n")){ if($ln -ceq 'user'){ $inPrompt = $true; continue }; if($inPrompt -and $ln -cmatch '^(codex|thinking|exec|tokens used|\d{4}-\d\d-\d\dT)'){ $inPrompt = $false }; if(-not $inPrompt){ $own.Add($ln) } }
$ownText = $own -join "`n"
$errLines = @($own | Where-Object { $_ -cmatch '\bERROR\b|^\s*(error|Error)\b|stream error|^\s*\[.*\]\s*(error|ERROR)' })
if($code -ne 0 -or -not (Test-Path $result)){
  $limitLines = @($errLines | Where-Object { $_ -match '(?i)usage limit|rate limit|quota|too many requests|\b429\b|purchase more credits' })
  if($limitLines.Count){
    Write-Output "CODEX LIMIT REACHED after $secs s. Stop the review loop and tell the director; do not buy credits or switch to an API key."
    $limitLines | Select-Object -First 3 | ForEach-Object { "  $_" }
    exit 3 }
  Write-Output "FAILED: Codex exit code $code after $secs s. Last lines of its log:"; ($logText.Trim() -split "`n" | Select-Object -Last 12) | ForEach-Object { "  $_" }; exit 1 }

$json = [IO.File]::ReadAllText($result)
$keep = Join-Path $outDir ("{0}_{1}_r{2}.json" -f $stamp,$kind,$Round)
[IO.File]::WriteAllText($keep, $json, (New-Object Text.UTF8Encoding $false))
$tokens = [regex]::Match($ownText,'(?im)^tokens used\s*\r?\n\s*([0-9][0-9,]*)', 'RightToLeft').Groups[1].Value
$r = $json | ConvertFrom-Json
Write-Output ''
Write-Output ("CODEX " + $kind.ToUpper() + " (round $Round, effort $effort, $secs s" + $(if($tokens){", $tokens tokens"}else{''}) + ")")
Write-Output "Verdict: $($r.verdict)"
Write-Output "Summary: $($r.summary)"
$n = 0
foreach($x in $r.findings){ $n++
  Write-Output ''
  Write-Output ("[{0}] {1} / {2} / {3} / confidence {4}: {5}" -f $x.id,$x.kind,$x.severity,$x.category,$x.confidence,$x.title)
  Write-Output ("    where:    {0}:{1}" -f $x.file,$x.line)
  Write-Output ("    problem:  {0}" -f $x.problem)
  Write-Output ("    evidence: {0}" -f $x.evidence)
  Write-Output ("    scenario: {0}" -f $x.failure_scenario)
  Write-Output ("    suggests: {0}" -f $x.suggestion) }
if($n -eq 0){ Write-Output 'No findings.' }
Write-Output ''
Write-Output "Not checked by Codex: $($r.not_checked)"
Write-Output "Saved: $keep"
exit 0
