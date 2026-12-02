# Runs tools/svg_validate.ps1 on every test file from tools/make_validator_samples.ps1 and checks the result against what is expected:
# the exit code and the message that must appear. Prints PASS/FAIL per case and a summary; exit code 1 if any case fails.
#   powershell -ExecutionPolicy Bypass -File tools/test_svg_validate.ps1
$root = Split-Path $PSScriptRoot -Parent; $dir = Join-Path $root 'docs\reference\character_template\tests'; $tpl = Join-Path $root 'docs\reference\character_template\average_man.svg'
& (Join-Path $PSScriptRoot 'make_validator_samples.ps1') | Out-Null
$E=[ordered]@{ # case = exit code, text that must appear
  valid_placeholder=@(0,'no joint gaps')
  fault_open_path=@(1,'[arm_near_fore] the path is not closed')
  fault_transform=@(1,'[leg_near_thigh] has a transform')
  fault_rect_shape=@(1,'[body_neck] contains a <rect>')
  fault_moved_anchor=@(1,'[anchor_shoulder_near] moved by')
  fault_shin_into_shoe=@(1,'[leg_near_shin] reaches the floor')
  fault_torso_into_head=@(1,'[body_torso] reaches into the head zone')
  fault_no_overlap_forearm=@(1,'[arm_near_fore] must extend about 1 unit past')
  fault_bad_command_letter=@(1,'[body_neck] the path data has characters that are not SVG path commands')
  fault_odd_coordinates=@(1,'[body_neck] cannot read the path data')
  fault_no_move_first=@(1,'[body_neck] the path data must start with a move command')
  fault_empty_d=@(1,'[body_neck] the path has no data')
  fault_bad_arc_flag=@(1,'[body_neck] cannot read the path data')
  fault_missing_anchor=@(1,'[anchor_knee_near] missing')
  fault_duplicate_anchor=@(1,'[anchor_elbow_far] appears twice')
  fault_anchor_not_circle=@(1,'[anchor_elbow_far] must be a circle')
  fault_neck_top_moved=@(1,'[anchor_neck_top] moved more than 1 unit')
  fault_nested_use=@(1,'[body_pelvis] contains a <use>')
  fault_nested_group=@(1,'[body_pelvis] contains a sub-group')
  fault_two_paths=@(1,'[body_pelvis] has 2 separate paths')
  fault_garment_open=@(1,'[garment_shirt_arm_near_upper] the path is not closed')
  fault_garment_too_small=@(1,'[garment_shirt_arm_near_upper] replaces ''arm_near_upper'' but is smaller')
  fault_garment_floating_detail=@(1,'[garment_shirt_detail_body_torso_collar] does not touch')
  fault_garment_detail_no_bone=@(1,'[garment_shirt_detail_collar] a detail must name the body part')
  fault_elbow_gap_square_ends=@(1,'[pose check, body arm_near] in the ''hard elbow bend')
  fault_garment_sleeve_gap=@(1,'[pose check, shirt arm_near]')
  fault_shade_spill=@(1,'[shade_body_torso] spills outside')
  fault_not_xml=@(2,'not readable as SVG/XML')
}
$pass=0; $fail=0
foreach($n in $E.Keys){ $f=Join-Path $dir ($n+'.svg'); $outp=& powershell -NoProfile -ExecutionPolicy Bypass -File (Join-Path $PSScriptRoot 'svg_validate.ps1') -File $f -Template $tpl 2>&1 | Out-String; $code=$LASTEXITCODE
  $want=$E[$n]; $okc=($code -eq $want[0]); $okt=$outp.Contains($want[1]); $crash=$outp -match 'Exception|could not check this layer|At line:'
  if($okc -and $okt -and -not $crash){ $pass++; Write-Output ("PASS  {0,-32} exit {1}  '{2}'" -f $n,$code,$want[1]) }
  else { $fail++; Write-Output ("FAIL  {0,-32} exit {1} (want {2}), message found: {3}, crash: {4}" -f $n,$code,$want[0],$okt,$crash); Write-Output ($outp.Trim() -split "`n" | Select-Object -First 6 | ForEach-Object { '        '+$_ }) } }
Write-Output "$pass passed, $fail failed, of $($E.Count) cases"
if($fail){ exit 1 } else { exit 0 }
