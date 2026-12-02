# Writes the editable SVG character templates (Phase 1 of the character pipeline, docs/reviews/character_template_spec.md).
# One template per character: docs/reference/character_template/average_man.svg and average_woman.svg.
# Coordinates: 1 game unit = 10 SVG px; game (0,0) = the point between the feet on the floor = SVG (400,700); game y grows UP (negative = above floor).
# Re-run to regenerate; the anchors below are read from the game (relaxed neutral pose, 2026-11-30).
$root = Split-Path $PSScriptRoot -Parent
$out = Join-Path $root 'docs\reference\character_template'
New-Item -ItemType Directory -Force $out | Out-Null
$inv = [Globalization.CultureInfo]::InvariantCulture
function X($u){ return (400 + 10*$u).ToString('0.##',$inv) }
function Y($g){ return (700 + 10*$g).ToString('0.##',$inv) }
function N($v){ return ([double]$v).ToString('0.##',$inv) }

$chars = @{
  man = @{ label='Average Man'; ref='tpl_ref_m.png'; neckHalf=2.2; torsoBack=-5.38; torsoFront=5.38;
    A=[ordered]@{ neck_base=@(0,-46.9); neck_top=@(0,-50.9); shoulder_near=@(-0.4,-44.4); elbow_near=@(-2.2,-35.17); wrist_near=@(-0.2,-26.4);
      shoulder_far=@(-1.9,-44.4); elbow_far=@(-2.18,-35); wrist_far=@(-1.6,-25.9); hip_center=@(-0.5,-28); hip_near=@(-1.1,-28); hip_far=@(0.1,-28);
      knee_near=@(-0.03,-16.49); knee_far=@(1.54,-16.53); ankle_near=@(-1.3,-5); ankle_far=@(0.7,-5) } }
  woman = @{ label='Average Woman'; ref='tpl_ref_f.png'; neckHalf=1.94; torsoBack=-5.16; torsoFront=5.16;
    A=[ordered]@{ neck_base=@(0,-46.9); neck_top=@(0,-50.9); shoulder_near=@(-0.38,-44.4); elbow_near=@(-2.19,-35.18); wrist_near=@(-0.2,-26.4);
      shoulder_far=@(-1.43,-44.45); elbow_far=@(-1.09,-35.05); wrist_far=@(-1.6,-25.9); hip_center=@(-0.48,-28); hip_near=@(-1.06,-28); hip_far=@(0.1,-28);
      knee_near=@(-0.01,-16.49); knee_far=@(1.53,-16.53); ankle_near=@(-1.3,-5); ankle_far=@(0.7,-5) } }
}
# parts in DRAW ORDER (first = furthest back). pivot = the joint the part rotates around; end = the joint at its other end (empty for the trunk)
$parts = @(
  # id, pivot, end, role, what to draw, pose (all | stand | sit), required (1) or optional (0)
  @('arm_far_upper','shoulder_far','elbow_far','sleeve','Far upper arm, behind the body','all',1),
  @('arm_far_fore','elbow_far','wrist_far','sleeve','Far forearm','all',1),
  @('cover_elbow_far','elbow_far','','sleeve','Optional: far elbow cover (only if the bent elbow needs a shaped outline; otherwise the game fills the joint)','all',0),
  @('leg_far_thigh','hip_far','knee_far','trousers','Far thigh','all',1),
  @('leg_far_shin','knee_far','ankle_far','trousers','Far lower leg','all',1),
  @('cover_knee_far','knee_far','','trousers','Optional: far knee cover','all',0),
  @('body_pelvis','hip_center','','trousers','Pelvis and hips, rigid with the torso (TRUNK bone)','all',1),
  @('leg_near_thigh','hip_near','knee_near','trousers','Near thigh','all',1),
  @('leg_near_shin','knee_near','ankle_near','trousers','Near lower leg','all',1),
  @('cover_knee_near','knee_near','','trousers','Optional: near knee cover','all',0),
  @('overlay_seat_stand','hip_center','','trousers','Seat overlay, drawn OVER the near thigh top while standing: the seat and hip flowing into the thigh (TRUNK bone)','stand',1),
  @('overlay_seat_sit','hip_center','','trousers','Optional: seat overlay for sitting (thighs forward); without it the standing overlay is used','sit',0),
  @('body_torso','hip_center','','shirt','Torso from the pelvis to the shoulder top (TRUNK bone)','all',1),
  @('body_neck','neck_base','neck_top','skin','Neck, rigid with the torso; reaches under the head','all',1),
  @('arm_near_upper','shoulder_near','elbow_near','sleeve','Near upper arm, with the shoulder cap','all',1),
  @('arm_near_fore','elbow_near','wrist_near','sleeve','Near forearm (the game draws the hand at the wrist)','all',1),
  @('cover_elbow_near','elbow_near','','sleeve','Optional: near elbow cover','all',0),
  @('overlay_shoulder_near','shoulder_near','','shirt','Shoulder overlay, drawn OVER the top of the near upper arm: the torso outline continuing over the arm root, so the arm grows out of the shoulder (TRUNK bone)','all',1)
)
$garments = @(
  # garment_<outfit>_<piece>: a piece REPLACES the body part of the same name while that outfit is worn; detail pieces are drawn on top
  'garment_shirt_body_torso','garment_shirt_overlay_shoulder_near','garment_shirt_arm_near_upper','garment_shirt_arm_near_fore','garment_shirt_arm_far_upper','garment_shirt_arm_far_fore',
  'garment_shirt_detail_body_torso_collar','garment_shirt_detail_body_torso_placket','garment_shirt_detail_arm_near_fore_cuff','garment_shirt_detail_body_torso_hem',
  'garment_tracksuit_body_torso','garment_tracksuit_overlay_shoulder_near','garment_tracksuit_arm_near_upper','garment_tracksuit_arm_near_fore','garment_tracksuit_arm_far_upper','garment_tracksuit_arm_far_fore',
  'garment_tracksuit_detail_body_torso_collar','garment_tracksuit_detail_arm_near_upper_stripe','garment_tracksuit_detail_arm_near_fore_cuff','garment_tracksuit_detail_body_torso_hem',
  'garment_trousers_body_pelvis','garment_trousers_overlay_seat_stand','garment_trousers_leg_near_thigh','garment_trousers_leg_near_shin','garment_trousers_leg_far_thigh','garment_trousers_leg_far_shin')

foreach($key in $chars.Keys){ $c=$chars[$key]; $A=$c.A
  $refPath = Join-Path $root ('tools\shots\' + $c.ref); $b64 = [Convert]::ToBase64String([IO.File]::ReadAllBytes($refPath))
  Copy-Item $refPath (Join-Path $out ('reference_current_' + $key + '.png')) -Force
  $sb = New-Object Text.StringBuilder
  [void]$sb.AppendLine('<?xml version="1.0" encoding="UTF-8"?>')
  [void]$sb.AppendLine('<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" xmlns:inkscape="http://www.inkscape.org/namespaces/inkscape" xmlns:sodipodi="http://sodipodi.sourceforge.net/DTD/sodipodi-0.dtd" width="800" height="760" viewBox="0 0 800 760" data-driftline-template="1" data-character="' + $key + '" data-units="10 px = 1 game unit; game origin (0,0) = SVG (400,700); game y up = SVG y down">')
  [void]$sb.AppendLine('  <title>Driftline character template: ' + $c.label + ' (relaxed neutral pose, facing right)</title>')
  # reference
  [void]$sb.AppendLine('  <g id="ref_current" inkscape:groupmode="layer" inkscape:label="ref_current (hidden: the game today, NOT approved anatomy; show only to compare)" sodipodi:insensitive="true" opacity="0.35" style="display:none">')
  [void]$sb.AppendLine('    <image x="0" y="0" width="800" height="760" xlink:href="data:image/png;base64,' + $b64 + '"/>')
  [void]$sb.AppendLine('  </g>')
  # guides
  [void]$sb.AppendLine('  <g id="guides" inkscape:groupmode="layer" inkscape:label="guides (locked)" sodipodi:insensitive="true" font-family="sans-serif" font-size="11" fill="#6a7a8a">')
  for($u=-30;$u -le 30;$u+=5){ [void]$sb.AppendLine('    <line x1="' + (X $u) + '" y1="40" x2="' + (X $u) + '" y2="720" stroke="#dde3e8" stroke-width="' + ($(if($u -eq 0){1}else{0.5})) + '"/>') }
  $marks=[ordered]@{ 'head top'=-62.15; 'chin'=-48.11; 'shoulder joints'=-44.4; 'elbow'=-35.2; 'hip joints'=-28; 'wrist'=-26.4; 'knee'=-16.5; 'ankle'=-5; 'FLOOR'=0 }
  foreach($k in $marks.Keys){ $yy=Y $marks[$k]; [void]$sb.AppendLine('    <line x1="40" y1="' + $yy + '" x2="760" y2="' + $yy + '" stroke="' + ($(if($k -eq 'FLOOR'){'#2a6a3a'}else{'#c8a040'})) + '" stroke-width="' + ($(if($k -eq 'FLOOR'){1.5}else{0.6})) + '" stroke-dasharray="' + ($(if($k -eq 'FLOOR'){''}else{'4 3'})) + '"/>'); [void]$sb.AppendLine('    <text x="600" y="' + ([double]$yy - 3).ToString('0.#',$inv) + '">' + $k + ' (' + (N (-$marks[$k])) + ')</text>') }
  [void]$sb.AppendLine('    <rect x="' + (X $c.torsoBack) + '" y="' + (Y -46.9) + '" width="' + (N (10*($c.torsoFront-$c.torsoBack))) + '" height="' + (N (10*(46.9-27.6))) + '" fill="none" stroke="#9ab" stroke-width="0.6" stroke-dasharray="2 3"/>')
  [void]$sb.AppendLine('    <text x="40" y="30" font-size="13" fill="#334">Driftline ' + $c.label + ': draw each body part in its own layer, in this pose. 10 px = 1 game unit. Faces right. Landmarks and anchors are the current game values: a starting point, not a rule.</text>')
  [void]$sb.AppendLine('  </g>')
  # keep-out zones
  [void]$sb.AppendLine('  <g id="keep_out" inkscape:groupmode="layer" inkscape:label="keep_out (locked: the game draws these)" sodipodi:insensitive="true" font-family="sans-serif" font-size="11" fill="#a03030">')
  [void]$sb.AppendLine('    <circle cx="' + (X 0) + '" cy="' + (Y -55.4) + '" r="67.5" fill="#ff4040" fill-opacity="0.07" stroke="#a03030" stroke-width="0.8" stroke-dasharray="3 3"/>')
  [void]$sb.AppendLine('    <text x="' + (X 7.5) + '" y="' + (Y -60) + '">head, face, hair, hats: drawn by the game</text>')
  [void]$sb.AppendLine('    <rect x="' + (X -4.6) + '" y="' + (Y -6) + '" width="125" height="62" fill="#ff4040" fill-opacity="0.07" stroke="#a03030" stroke-width="0.8" stroke-dasharray="3 3"/>')
  [void]$sb.AppendLine('    <text x="' + (X 8) + '" y="' + (Y -1) + '">shoes: drawn by the game (end the shins at the ankle anchors)</text>')
  [void]$sb.AppendLine('    <text x="' + (X 1.5) + '" y="' + (Y -24) + '">hands: drawn by the game at the wrists</text>')
  [void]$sb.AppendLine('  </g>')
  # anchors
  [void]$sb.AppendLine('  <g id="anchors" inkscape:groupmode="layer" inkscape:label="anchors (locked; move only on purpose, then say so)" sodipodi:insensitive="true" font-family="sans-serif" font-size="8.5" fill="#1060c0">')
  foreach($k in $A.Keys){ $p=$A[$k]; [void]$sb.AppendLine('    <circle id="anchor_' + $k + '" cx="' + (X $p[0]) + '" cy="' + (Y $p[1]) + '" r="2.6" fill="#1060c0" data-game-x="' + (N $p[0]) + '" data-game-y="' + (N $p[1]) + '"/>'); $far=$k -like '*_far' -or $k -eq 'hip_center'; [void]$sb.AppendLine('    <text x="' + ([double](X $p[0]) + ($(if($far){-4}else{4}))).ToString('0.#',$inv) + '" y="' + ([double](Y $p[1]) + 3).ToString('0.#',$inv) + '"' + ($(if($far){' text-anchor="end"'}else{''})) + '>' + $k + '</text>') }
  foreach($pt in $parts){ if($pt[2]){ $pa=$A[$pt[1]]; $pb=$A[$pt[2]]; [void]$sb.AppendLine('    <line x1="' + (X $pa[0]) + '" y1="' + (Y $pa[1]) + '" x2="' + (X $pb[0]) + '" y2="' + (Y $pb[1]) + '" stroke="#1060c0" stroke-width="0.7" stroke-dasharray="2 2"/>') } }
  [void]$sb.AppendLine('  </g>')
  # body parts: empty layers to draw into, in draw order (first = back)
  [void]$sb.AppendLine('  <g id="body" inkscape:groupmode="layer" inkscape:label="BODY (draw here, one closed path per part layer)">')
  foreach($pt in $parts){ $lbl = $pt[0] + ($(if($pt[6] -eq 0){' (optional)'}else{''})); [void]$sb.AppendLine('    <g id="' + $pt[0] + '" inkscape:groupmode="layer" inkscape:label="' + $lbl + '" data-pivot="' + $pt[1] + '" data-end="' + $pt[2] + '" data-role="' + $pt[3] + '" data-pose="' + $pt[5] + '" data-required="' + $pt[6] + '"><desc>' + $pt[4] + '</desc></g>') }
  [void]$sb.AppendLine('  </g>')
  [void]$sb.AppendLine('  <g id="shading" inkscape:groupmode="layer" inkscape:label="SHADING (optional: shade_PART, the shadow side of a part; the game combines them into one soft pass)" style="display:none">')
  foreach($sh in 'body_torso','body_pelvis','arm_near_upper','arm_near_fore','arm_far_upper','arm_far_fore','leg_near_thigh','leg_near_shin','leg_far_thigh','leg_far_shin'){ [void]$sb.AppendLine('    <g id="shade_' + $sh + '" inkscape:groupmode="layer" inkscape:label="shade_' + $sh + '"></g>') }
  [void]$sb.AppendLine('  </g>')
  [void]$sb.AppendLine('  <g id="garments" inkscape:groupmode="layer" inkscape:label="GARMENTS (optional test garments: standard shirt, tracksuit, trousers)" style="display:none">')
  foreach($gm in $garments){ [void]$sb.AppendLine('    <g id="' + $gm + '" inkscape:groupmode="layer" inkscape:label="' + $gm + '"></g>') }
  [void]$sb.AppendLine('  </g>')
  [void]$sb.AppendLine('</svg>')
  $file = Join-Path $out ('average_' + $key + '.svg')
  [IO.File]::WriteAllText($file, $sb.ToString(), (New-Object Text.UTF8Encoding $false))
  "$file : $((Get-Item $file).Length) bytes"
}
