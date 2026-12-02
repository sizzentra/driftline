# Test artwork for tools/svg_validate.ps1 (run by tools/test_svg_validate.ps1). A plain placeholder body built from the template anchors, and copies
# with ONE planted fault each. Output: docs/reference/character_template/tests/. These are test shapes, not artwork.
$root = Split-Path $PSScriptRoot -Parent; $tpl = Join-Path $root 'docs\reference\character_template\average_man.svg'; $out = Join-Path $root 'docs\reference\character_template\tests'
New-Item -ItemType Directory -Force $out | Out-Null; Get-ChildItem $out -Filter *.svg | Remove-Item -Confirm:$false
$inv=[Globalization.CultureInfo]::InvariantCulture; function F($v){ return ([double]$v).ToString('0.##',$inv) }
[xml]$t=[IO.File]::ReadAllText($tpl,[Text.Encoding]::UTF8); $AN=@{}; foreach($c in $t.SelectNodes("//*[local-name()='circle'][starts-with(@id,'anchor_')]")){ $AN[$c.GetAttribute('id').Substring(7)]=@([double]::Parse($c.GetAttribute('cx'),$inv),[double]::Parse($c.GetAttribute('cy'),$inv)) }
# a limb from pivot p to end q, half-width w, reaching 1 unit behind the pivot and 1.6 past the end; rounded ends unless -square
function Limb($p,$q,$w,[switch]$square){ $dx=$q[0]-$p[0]; $dy=$q[1]-$p[1]; $L=[math]::Sqrt($dx*$dx+$dy*$dy); $ux=$dx/$L; $uy=$dy/$L; $nx=-$uy; $ny=$ux
  $b=@(($p[0]-$ux*10),($p[1]-$uy*10)); $e=@(($q[0]+$ux*16),($q[1]+$uy*16)); $capE=$(if($square){' L '}else{' Q '+(F ($e[0]+$ux*$w))+' '+(F ($e[1]+$uy*$w))+' '}); $capB=$(if($square){' L '}else{' Q '+(F ($b[0]-$ux*$w))+' '+(F ($b[1]-$uy*$w))+' '})
  return 'M '+(F ($b[0]+$nx*$w))+' '+(F ($b[1]+$ny*$w))+' L '+(F ($e[0]+$nx*$w))+' '+(F ($e[1]+$ny*$w))+$capE+(F ($e[0]-$nx*$w))+' '+(F ($e[1]-$ny*$w))+' L '+(F ($b[0]-$nx*$w))+' '+(F ($b[1]-$ny*$w))+$capB+(F ($b[0]+$nx*$w))+' '+(F ($b[1]+$ny*$w))+' Z' }
function Box($x0,$y0,$x1,$y1){ $r=6; return 'M '+(F ($x0+$r))+' '+(F $y0)+' L '+(F ($x1-$r))+' '+(F $y0)+' Q '+(F $x1)+' '+(F $y0)+' '+(F $x1)+' '+(F ($y0+$r))+' L '+(F $x1)+' '+(F ($y1-$r))+' Q '+(F $x1)+' '+(F $y1)+' '+(F ($x1-$r))+' '+(F $y1)+' L '+(F ($x0+$r))+' '+(F $y1)+' Q '+(F $x0)+' '+(F $y1)+' '+(F $x0)+' '+(F ($y1-$r))+' L '+(F $x0)+' '+(F ($y0+$r))+' Q '+(F $x0)+' '+(F $y0)+' '+(F ($x0+$r))+' '+(F $y0)+' Z' }
$P=[ordered]@{
  arm_far_upper=(Limb $AN.shoulder_far $AN.elbow_far 24); arm_far_fore=(Limb $AN.elbow_far $AN.wrist_far 20); leg_far_thigh=(Limb $AN.hip_far $AN.knee_far 32); leg_far_shin=(Limb $AN.knee_far $AN.ankle_far 25)
  body_pelvis=(Box 346 405 454 512); leg_near_thigh=(Limb $AN.hip_near $AN.knee_near 33); leg_near_shin=(Limb $AN.knee_near $AN.ankle_near 25)
  overlay_seat_stand=(Box 347 410 405 452); body_torso=(Box 346 226 454 426); body_neck=(Box 382 186 418 240)
  arm_near_upper=(Limb $AN.shoulder_near $AN.elbow_near 26); arm_near_fore=(Limb $AN.elbow_near $AN.wrist_near 21); overlay_shoulder_near=(Box 362 226 428 274) }
function Make($name,$mut){ $s=[IO.File]::ReadAllText($tpl,[Text.Encoding]::UTF8)
  foreach($k in $P.Keys){ $d=$P[$k]; if($mut.ContainsKey('d_'+$k)){ $d=$mut['d_'+$k] }; $el='<path d="'+$d+'" fill="#8899aa"/>'; if($mut.ContainsKey('el_'+$k)){ $el=$mut['el_'+$k] }
    $s=[regex]::Replace($s,'(<g id="'+$k+'" [^>]*>)(<desc>.*?</desc>)(</g>)',{ param($m) $m.Groups[1].Value+$m.Groups[2].Value+$el+$m.Groups[3].Value }) }
  foreach($k in $mut.Keys){ if($k -like 'layer_*'){ $id=$k.Substring(6); $s=[regex]::Replace($s,'(<g id="'+$id+'" [^>]*>)(</g>)',{ param($m) $m.Groups[1].Value+$mut[$k]+$m.Groups[2].Value }) } }
  foreach($k in ($mut.Keys | Sort-Object)){ if($k -like 'raw_*'){ if(-not $s.Contains($mut[$k][0])){ throw "test '$name': text to replace not found: $($mut[$k][0])" }; $s=$s.Replace($mut[$k][0],$mut[$k][1]) } }
  if($mut.ContainsKey('whole')){ $s=$mut['whole'] }
  [IO.File]::WriteAllText((Join-Path $out ($name+'.svg')),$s,(New-Object Text.UTF8Encoding $false)) }
$collar=(Box 380 228 420 240)
$big=(Limb @(($AN.shoulder_near[0]),($AN.shoulder_near[1])) $AN.elbow_near 34)  # a sleeve wider than the arm (a valid garment piece)
$elbowAnchor=[regex]::Match([IO.File]::ReadAllText($tpl),'<circle id="anchor_elbow_far"[^>]*/>').Value; $kneeAnchor=[regex]::Match([IO.File]::ReadAllText($tpl),'<circle id="anchor_knee_near"[^>]*/>').Value
$Cases=[ordered]@{
  valid_placeholder=@{}
  fault_open_path=@{ d_arm_near_fore=((Limb $AN.elbow_near $AN.wrist_near 21) -replace ' Q [-0-9. ]+ Z$','') }
  fault_transform=@{ raw_1=@('<g id="leg_near_thigh" ','<g transform="translate(5,0)" id="leg_near_thigh" ') }
  fault_rect_shape=@{ el_body_neck='<rect x="382" y="186" width="36" height="54" fill="#8899aa"/>' }
  fault_moved_anchor=@{ raw_1=@('id="anchor_shoulder_near" cx="396" cy="256"','id="anchor_shoulder_near" cx="356" cy="236"') }
  fault_shin_into_shoe=@{ d_leg_near_shin=(Limb $AN.knee_near @($AN.ankle_near[0],($AN.ankle_near[1]+30)) 25) }
  fault_torso_into_head=@{ d_body_torso=(Box 346 150 454 426) }
  fault_no_overlap_forearm=@{ d_arm_near_fore=('M '+(F ($AN.elbow_near[0]-18))+' '+(F ($AN.elbow_near[1]+2))+' L '+(F ($AN.wrist_near[0]+18))+' '+(F ($AN.wrist_near[1]-2))+' L '+(F ($AN.wrist_near[0]-18))+' '+(F ($AN.wrist_near[1]+2))+' Z') }
  fault_bad_command_letter=@{ d_body_neck='M 382 186 L 418 186 X 418 240 L 382 240 Z' }
  fault_odd_coordinates=@{ d_body_neck='M 382 186 L 418 186 L 418 240 L 382 Z' }
  fault_no_move_first=@{ d_body_neck='L 382 186 L 418 186 L 418 240 L 382 240 Z' }
  fault_empty_d=@{ el_body_neck='<path d="" fill="#8899aa"/>' }
  fault_bad_arc_flag=@{ d_body_neck='M 382 186 L 418 186 A 5 5 0 2 1 418 240 L 382 240 Z' }
  fault_missing_anchor=@{ raw_1=@($kneeAnchor,'') }
  fault_duplicate_anchor=@{ raw_1=@($elbowAnchor,($elbowAnchor+$elbowAnchor)) }
  fault_anchor_not_circle=@{ raw_1=@($elbowAnchor,'<rect id="anchor_elbow_far" x="376" y="346" width="4" height="4"/>') }
  fault_neck_top_moved=@{ raw_1=@('id="anchor_neck_top" cx="400" cy="191"','id="anchor_neck_top" cx="400" cy="171"') }
  fault_nested_use=@{ el_body_pelvis=('<path d="'+(Box 346 405 454 512)+'" fill="#8899aa"/><use href="#body_neck"/>') }
  fault_nested_group=@{ el_body_pelvis=('<g><path d="'+(Box 346 405 454 512)+'" fill="#8899aa"/></g>') }
  fault_two_paths=@{ el_body_pelvis=('<path d="'+(Box 346 405 454 512)+'"/><path d="'+(Box 350 420 380 440)+'"/>') }
  fault_garment_open=@{ layer_garment_shirt_arm_near_upper=('<path d="'+($big -replace ' Z$','' -replace ' Q [-0-9. ]+$','')+'"/>') }
  fault_garment_too_small=@{ layer_garment_shirt_arm_near_upper=('<path d="'+(Limb $AN.shoulder_near $AN.elbow_near 12)+'"/>') }
  fault_garment_floating_detail=@{ layer_garment_shirt_detail_body_torso_collar=('<path d="'+(Box 600 100 640 130)+'"/>') }
  fault_garment_detail_no_bone=@{ raw_1=@('<g id="garment_shirt_detail_body_torso_collar" inkscape:groupmode="layer" inkscape:label="garment_shirt_detail_body_torso_collar"></g>',('<g id="garment_shirt_detail_collar" inkscape:groupmode="layer" inkscape:label="garment_shirt_detail_collar"><path d="'+$collar+'"/></g>')) }
  fault_elbow_gap_square_ends=@{ d_arm_near_upper=(Limb $AN.shoulder_near $AN.elbow_near 26 -square); d_arm_near_fore=(Limb $AN.elbow_near $AN.wrist_near 21 -square) }
  fault_garment_sleeve_gap=@{ layer_garment_shirt_arm_near_upper=('<path d="'+(Limb $AN.shoulder_near $AN.elbow_near 28 -square)+'"/>'); layer_garment_shirt_arm_near_fore=('<path d="'+(Limb $AN.elbow_near $AN.wrist_near 23 -square)+'"/>') }
  fault_shade_spill=@{ layer_shade_body_torso=('<path d="'+(Box 300 300 360 360)+'"/>') }
  fault_not_xml=@{ whole='<svg viewBox="0 0 800 760"><g id="body"><path d="M 0 0 L 5 5 Z"></g>' }
}
foreach($n in $Cases.Keys){ Make $n $Cases[$n] }
"$($Cases.Count) test files written to $out"
