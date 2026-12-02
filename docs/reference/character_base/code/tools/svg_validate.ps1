# Driftline character artwork validator, revision 3 (development only; never edits the SVG, never touches the game).
# Checks an SVG made from docs/reference/character_template/*.svg against docs/reviews/character_template_spec.md.
#   powershell -ExecutionPolicy Bypass -File tools/svg_validate.ps1 -File art.svg [-Template docs/reference/character_template/average_man.svg] [-Empty]
# -Empty allows empty part layers (a fresh template). Exit code: 0 = no errors, 1 = errors, 2 = the file could not be read at all.
# Checks: file and coordinate system; layer names; anchors (missing, duplicated, moved, reach); every part and garment piece (only one closed path,
# no transforms, no other elements, readable path data, node count, bounds, keep-out zones, joints contained and overlapped); optional shading
# layers inside their part; and a POSE SIMULATION: every limb is turned rigidly into the game's real poses (rod grip, cast, reeling, a hard elbow
# bend, sitting, a deep knee bend) and each joint is tested for gaps, with the same test for each garment set.
param([Parameter(Mandatory=$true)][string]$File, [string]$Template, [switch]$Empty)
$ErrorActionPreference = 'Stop'
$inv = [Globalization.CultureInfo]::InvariantCulture
$script:errs = New-Object Collections.Generic.List[string]; $script:warns = New-Object Collections.Generic.List[string]; $script:oks = New-Object Collections.Generic.List[string]
function Err($w,$m){ $script:errs.Add("ERROR [$w] $m") } ; function Warn($w,$m){ $script:warns.Add("WARN  [$w] $m") } ; function Ok($m){ $script:oks.Add("OK    $m") }
function GX($px){ return ($px-400)/10 } ; function GY($py){ return ($py-700)/10 } ; function PX($gx){ return 400+10*$gx } ; function PY($gy){ return 700+10*$gy }

# ---------- the contract: id, pivot, end, required, kind
$PARTS = @(
  @('arm_far_upper','shoulder_far','elbow_far',1,'limb'), @('arm_far_fore','elbow_far','wrist_far',1,'limb'), @('cover_elbow_far','elbow_far','',0,'cover'),
  @('leg_far_thigh','hip_far','knee_far',1,'limb'), @('leg_far_shin','knee_far','ankle_far',1,'limb'), @('cover_knee_far','knee_far','',0,'cover'),
  @('body_pelvis','hip_center','',1,'pelvis'), @('leg_near_thigh','hip_near','knee_near',1,'limb'), @('leg_near_shin','knee_near','ankle_near',1,'limb'), @('cover_knee_near','knee_near','',0,'cover'),
  @('overlay_seat_stand','hip_center','',1,'seat'), @('overlay_seat_sit','hip_center','',0,'seat'), @('body_torso','hip_center','',1,'torso'), @('body_neck','neck_base','neck_top',1,'neck'),
  @('arm_near_upper','shoulder_near','elbow_near',1,'limb'), @('arm_near_fore','elbow_near','wrist_near',1,'limb'), @('cover_elbow_near','elbow_near','',0,'cover'), @('overlay_shoulder_near','shoulder_near','',1,'shoulder'))
$PART=@{}; foreach($p in $PARTS){ $PART[$p[0]]=$p }
$ANCH = @('neck_base','neck_top','shoulder_near','elbow_near','wrist_near','shoulder_far','elbow_far','wrist_far','hip_center','hip_near','hip_far','knee_near','knee_far','ankle_near','ankle_far')
$ALLOWED_IN_PART = @('path','desc','title','metadata')
$HEAD = @{ cx=400; cy=146; r=67.5 }
$REACH = @( @('rod grip',9,-35), @('cast wind-up',4,-41), @('relaxed hand',-0.2,-26.4) )

# ---------- path reading: strict (any character that is not a command, a number or a separator is an error)
function Flatten([string]$d){
  if([string]::IsNullOrWhiteSpace($d)){ return @{ err='the path has no data (d is empty)' } }
  $leftover = [regex]::Replace($d,'[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?|[\s,]','')
  if($leftover.Length){ return @{ err="the path data has characters that are not SVG path commands or numbers: '$($leftover.Substring(0,[math]::Min(12,$leftover.Length)))'" } }
  $tok = @([regex]::Matches($d,'[MmLlHhVvCcSsQqTtAaZz]|[-+]?(?:\d+\.?\d*|\.\d+)(?:[eE][-+]?\d+)?') | ForEach-Object { $_.Value })
  if($tok.Count -eq 0 -or $tok[0] -notmatch '^[Mm]$'){ return @{ err='the path data must start with a move command (M or m)' } }
  $subs = New-Object Collections.Generic.List[object]; $cur=$null; $x=0.0;$y=0.0;$sx=0.0;$sy=0.0; $cmd=''; $nodes=0; $lcx=0.0;$lcy=0.0;$lqx=0.0;$lqy=0.0; $prev=''
  $script:tokv=$tok; $script:kpos=0
  function num(){ if($script:kpos -ge $script:tokv.Count -or $script:tokv[$script:kpos] -match '^[A-Za-z]$'){ throw 'missing number' }; $v=[double]::Parse($script:tokv[$script:kpos],$inv); $script:kpos++; return $v }
  while($script:kpos -lt $tok.Count){
    $tk=$tok[$script:kpos]; if($tk -match '^[A-Za-z]$'){ $cmd=$tk; $script:kpos++; if($cmd -eq 'Z' -or $cmd -eq 'z'){ if($cur){ $cur.closed=$true; $x=$sx;$y=$sy }; $prev=$cmd; continue } }
    elseif($cmd -eq 'Z' -or $cmd -eq 'z'){ return @{ err="number '$tk' after a close command (Z) without a new command" } }
    $rel = $cmd -cmatch '^[a-z]$'; $C=$cmd.ToUpper()
    try {
      switch($C){
        'M' { $nx=(num);$ny=(num); if($rel){$nx+=$x;$ny+=$y}; $x=$nx;$y=$ny;$sx=$x;$sy=$y; $cur=@{pts=New-Object Collections.Generic.List[double[]];closed=$false}; $subs.Add($cur); $cur.pts.Add(@($x,$y)); $nodes++; $cmd=$(if($rel){'l'}else{'L'}) }
        'L' { $nx=(num);$ny=(num); if($rel){$nx+=$x;$ny+=$y}; $x=$nx;$y=$ny; $cur.pts.Add(@($x,$y)); $nodes++ }
        'H' { $nx=(num); if($rel){$nx+=$x}; $x=$nx; $cur.pts.Add(@($x,$y)); $nodes++ }
        'V' { $ny=(num); if($rel){$ny+=$y}; $y=$ny; $cur.pts.Add(@($x,$y)); $nodes++ }
        {$_ -in 'C','S','Q','T'} {
          if($C -eq 'C'){ $x1=(num);$y1=(num);$x2=(num);$y2=(num);$ex=(num);$ey=(num); if($rel){$x1+=$x;$y1+=$y;$x2+=$x;$y2+=$y;$ex+=$x;$ey+=$y} }
          elseif($C -eq 'S'){ $x2=(num);$y2=(num);$ex=(num);$ey=(num); if($rel){$x2+=$x;$y2+=$y;$ex+=$x;$ey+=$y}; if($prev -match '^[CcSs]$'){ $x1=2*$x-$lcx;$y1=2*$y-$lcy }else{ $x1=$x;$y1=$y } }
          elseif($C -eq 'Q'){ $qx=(num);$qy=(num);$ex=(num);$ey=(num); if($rel){$qx+=$x;$qy+=$y;$ex+=$x;$ey+=$y}; $x1=$x+2/3*($qx-$x);$y1=$y+2/3*($qy-$y);$x2=$ex+2/3*($qx-$ex);$y2=$ey+2/3*($qy-$ey); $lqx=$qx;$lqy=$qy }
          else { $ex=(num);$ey=(num); if($rel){$ex+=$x;$ey+=$y}; if($prev -match '^[QqTt]$'){ $qx=2*$x-$lqx;$qy=2*$y-$lqy }else{ $qx=$x;$qy=$y }; $x1=$x+2/3*($qx-$x);$y1=$y+2/3*($qy-$y);$x2=$ex+2/3*($qx-$ex);$y2=$ey+2/3*($qy-$ey); $lqx=$qx;$lqy=$qy }
          for($s=1;$s -le 10;$s++){ $u=$s/10; $w0=(1-$u)*(1-$u)*(1-$u); $w1=3*(1-$u)*(1-$u)*$u; $w2=3*(1-$u)*$u*$u; $w3=$u*$u*$u; $cur.pts.Add(@(($w0*$x+$w1*$x1+$w2*$x2+$w3*$ex),($w0*$y+$w1*$y1+$w2*$y2+$w3*$ey))) }
          $lcx=$x2;$lcy=$y2; $x=$ex;$y=$ey; $nodes++ }
        'A' { $rx=[math]::Abs((num));$ry=[math]::Abs((num));$phi=(num)*[math]::PI/180;$fa=(num);$fs=(num);$ex=(num);$ey=(num); if($rel){$ex+=$x;$ey+=$y}
          if(($fa -ne 0 -and $fa -ne 1) -or ($fs -ne 0 -and $fs -ne 1)){ throw 'arc flags must be 0 or 1' }
          if($rx -eq 0 -or $ry -eq 0){ $cur.pts.Add(@($ex,$ey)) } else {
            $cp=[math]::Cos($phi);$sp=[math]::Sin($phi); $dx=($x-$ex)/2;$dy=($y-$ey)/2; $x1p=$cp*$dx+$sp*$dy;$y1p=-$sp*$dx+$cp*$dy
            $lam=($x1p*$x1p)/($rx*$rx)+($y1p*$y1p)/($ry*$ry); if($lam -gt 1){ $rx*=[math]::Sqrt($lam);$ry*=[math]::Sqrt($lam) }
            $num2=$rx*$rx*$ry*$ry-$rx*$rx*$y1p*$y1p-$ry*$ry*$x1p*$x1p; $den=$rx*$rx*$y1p*$y1p+$ry*$ry*$x1p*$x1p; $co=[math]::Sqrt([math]::Max(0,$num2/[math]::Max($den,1e-12))); if($fa -eq $fs){$co=-$co}
            $cxp=$co*$rx*$y1p/$ry; $cyp=-$co*$ry*$x1p/$rx; $ccx=$cp*$cxp-$sp*$cyp+($x+$ex)/2; $ccy=$sp*$cxp+$cp*$cyp+($y+$ey)/2
            $t1=[math]::Atan2(($y1p-$cyp)/$ry,($x1p-$cxp)/$rx); $t2=[math]::Atan2((-$y1p-$cyp)/$ry,(-$x1p-$cxp)/$rx); $dt=$t2-$t1; if($fs -eq 0 -and $dt -gt 0){$dt-=2*[math]::PI}; if($fs -eq 1 -and $dt -lt 0){$dt+=2*[math]::PI}
            for($s=1;$s -le 12;$s++){ $tt=$t1+$dt*$s/12; $cur.pts.Add(@(($ccx+$rx*[math]::Cos($tt)*$cp-$ry*[math]::Sin($tt)*$sp),($ccy+$rx*[math]::Cos($tt)*$sp+$ry*[math]::Sin($tt)*$cp))) } }
          $x=$ex;$y=$ey; $nodes++ }
      } } catch { return @{ err="cannot read the path data: a '$cmd' command near item $($script:kpos) has missing or wrong numbers" } }
    $prev=$cmd }
  foreach($sp2 in $subs){ if(-not $sp2.closed -and $sp2.pts.Count -gt 1){ $f=$sp2.pts[0]; $l=$sp2.pts[$sp2.pts.Count-1]; if([math]::Abs($f[0]-$l[0]) -lt .5 -and [math]::Abs($f[1]-$l[1]) -lt .5){ $sp2.closed=$true } } }
  return @{ subs=$subs; nodes=$nodes }
}
function Inside($fl,[double]$px,[double]$py){ $in=$false; foreach($sp2 in $fl.subs){ $p=$sp2.pts; $n=$p.Count; $j=$n-1; for($i=0;$i -lt $n;$i++){ $xi=$p[$i][0];$yi=$p[$i][1];$xj=$p[$j][0];$yj=$p[$j][1]; if((($yi -gt $py) -ne ($yj -gt $py)) -and ($px -lt ($xj-$xi)*($py-$yi)/(($yj-$yi)+1e-12)+$xi)){ $in=-not $in }; $j=$i } }; return $in }
function InAny($list,[double]$px,[double]$py){ foreach($f in $list){ if($f -and (Inside $f $px $py)){ return $true } }; return $false }
function AllPts($fl){ $o=New-Object Collections.Generic.List[double[]]; foreach($sp2 in $fl.subs){ foreach($p in $sp2.pts){ $o.Add($p) } }; return ,$o }
function Dist($a,$b){ return [math]::Sqrt([math]::Pow($a[0]-$b[0],2)+[math]::Pow($a[1]-$b[1],2)) }
function HalfWidth($fl,$j){ $best=1e9; foreach($p in (AllPts $fl)){ $d=Dist $p $j; if($d -lt $best){ $best=$d } }; return $best }   # joint to nearest outline point
function Turn($fl,$p0,$e0,$p1,$e1){ $th=[math]::Atan2($e1[1]-$p1[1],$e1[0]-$p1[0])-[math]::Atan2($e0[1]-$p0[1],$e0[0]-$p0[0]); $c=[math]::Cos($th);$s=[math]::Sin($th)
  $subs=New-Object Collections.Generic.List[object]; foreach($sp2 in $fl.subs){ $np=New-Object Collections.Generic.List[double[]]; foreach($q in $sp2.pts){ $dx=$q[0]-$p0[0];$dy=$q[1]-$p0[1]; $np.Add(@(($p1[0]+$c*$dx-$s*$dy),($p1[1]+$s*$dx+$c*$dy))) }; $subs.Add(@{pts=$np;closed=$true}) }; return @{subs=$subs} }
function ShiftShape($fl,$dx,$dy){ $subs=New-Object Collections.Generic.List[object]; foreach($sp2 in $fl.subs){ $np=New-Object Collections.Generic.List[double[]]; foreach($q in $sp2.pts){ $np.Add(@(($q[0]+$dx),($q[1]+$dy))) }; $subs.Add(@{pts=$np;closed=$true}) }; return @{subs=$subs} }
function IK($a,$b,$l1,$l2,$side){ $dx=$b[0]-$a[0];$dy=$b[1]-$a[1]; $d=[math]::Max(.01,[math]::Min([math]::Sqrt($dx*$dx+$dy*$dy),$l1+$l2-.02)); $an=[math]::Atan2($dy,$dx); $k=[math]::Acos([math]::Max(-1,[math]::Min(1,($l1*$l1+$d*$d-$l2*$l2)/(2*$l1*$d))))
  $j1=@(($a[0]+[math]::Cos($an+$k)*$l1),($a[1]+[math]::Sin($an+$k)*$l1)); $j2=@(($a[0]+[math]::Cos($an-$k)*$l1),($a[1]+[math]::Sin($an-$k)*$l1))
  if($side -gt 0){ if($j1[1] -gt $j2[1]){ return $j1 } else { return $j2 } } else { if($j1[0] -gt $j2[0]){ return $j1 } else { return $j2 } } }
function EndOf($j,$l2,$b){ $dx=$b[0]-$j[0];$dy=$b[1]-$j[1]; $L=[math]::Sqrt($dx*$dx+$dy*$dy); if($L -lt 1e-6){ return $b }; return @(($j[0]+$dx/$L*$l2),($j[1]+$dy/$L*$l2)) }
function Ring($cover,$c,$r){ $miss=0; for($k=0;$k -lt 32;$k++){ $a=2*[math]::PI*$k/32; if(-not (InAny $cover ($c[0]+$r*[math]::Cos($a)) ($c[1]+$r*[math]::Sin($a)))){ $miss++ } }; return $miss }

# ---------- load
if(-not (Test-Path $File)){ Write-Output "ERROR [file] not found: $File"; exit 2 }
$hash=(Get-FileHash $File -Algorithm SHA256).Hash.Substring(0,16)
try { [xml]$doc = [IO.File]::ReadAllText((Resolve-Path $File),[Text.Encoding]::UTF8) } catch { Write-Output "ERROR [file] not readable as SVG/XML: $($_.Exception.Message.Split([char]10)[0])"; exit 2 }
$svg=$doc.DocumentElement
if($svg.LocalName -ne 'svg'){ Err 'file' 'the top element is not <svg>' }
$vb=($svg.GetAttribute('viewBox') -replace ',',' ' -replace '\s+',' ').Trim(); if($vb -ne '0 0 800 760'){ Err 'file' "viewBox is '$vb'; it must stay '0 0 800 760' (the template's coordinate system). Do not resize or crop the document." } else { Ok 'coordinate system (viewBox 0 0 800 760)' }
$G=@{}; foreach($gn in $doc.SelectNodes("//*[local-name()='g'][@id]")){ $id=$gn.GetAttribute('id'); if($G.ContainsKey($id)){ Err $id 'two layers have this name; rename or delete one' } else { $G[$id]=$gn } }
foreach($root in 'body','anchors'){ if(-not $G[$root]){ Err $root "layer '$root' is missing (do not delete or rename template layers)" } }
foreach($root in 'body','garments','anchors','shading'){ if($G[$root]){ if($G[$root].GetAttribute('transform')){ Err $root 'the layer itself has a transform; remove it (apply it to the shapes)' }; foreach($n in $G[$root].SelectNodes(".//*[@transform]")){ $nm=$n.GetAttribute('id'); if(-not $nm){ $nm=$n.ParentNode.GetAttribute('id') }; Err $nm "has a transform ('$($n.GetAttribute('transform'))'). Apply it to the geometry first (Inkscape: Object > Apply Transform)." } } }

# ---------- anchors
$A=@{}; $T=@{}
if($Template){ [xml]$tdoc=[IO.File]::ReadAllText((Resolve-Path $Template),[Text.Encoding]::UTF8); foreach($c in $tdoc.SelectNodes("//*[local-name()='circle'][starts-with(@id,'anchor_')]")){ $T[$c.GetAttribute('id').Substring(7)]=@([double]::Parse($c.GetAttribute('cx'),$inv),[double]::Parse($c.GetAttribute('cy'),$inv)) } }
foreach($c in $doc.SelectNodes("//*[starts-with(@id,'anchor_')]")){ $nm=$c.GetAttribute('id').Substring(7)
  if($c.LocalName -ne 'circle'){ Err "anchor_$nm" "must be a circle (it is a <$($c.LocalName)>); keep the template's anchor dots"; continue }
  if($A.ContainsKey($nm)){ Err "anchor_$nm" 'appears twice; delete the copy (the converter would not know which one is the joint)'; continue }
  try { $A[$nm]=@([double]::Parse($c.GetAttribute('cx'),$inv),[double]::Parse($c.GetAttribute('cy'),$inv)) } catch { Err "anchor_$nm" 'its position (cx, cy) is not a number'; continue }
  if(-not $T.ContainsKey($nm) -and $c.GetAttribute('data-game-x')){ $T[$nm]=@((PX ([double]::Parse($c.GetAttribute('data-game-x'),$inv))),(PY ([double]::Parse($c.GetAttribute('data-game-y'),$inv)))) } }
foreach($nm in @($A.Keys)){ if($ANCH -notcontains $nm){ Warn "anchor_$nm" 'is not one of the template anchors; it is ignored' } }
foreach($nm in $ANCH){ if(-not $A.ContainsKey($nm)){ Err "anchor_$nm" 'missing (keep every anchor dot; move it if needed, never delete it)' } elseif($T.ContainsKey($nm)){ $dx=(GX $A[$nm][0])-(GX $T[$nm][0]); $dy=(GY $A[$nm][1])-(GY $T[$nm][1]); if([math]::Abs($dx) -gt .05 -or [math]::Abs($dy) -gt .05){ Warn "anchor_$nm" ("moved by {0:0.##}, {1:0.##} game units from the template. Allowed, but say why: limb lengths, reach and sitting follow it." -f $dx,$dy) } } }
$anchOK = @($ANCH | Where-Object { -not $A.ContainsKey($_) }).Count -eq 0
if($A['neck_top'] -and [math]::Abs((GY $A['neck_top'][1]) - (-50.9)) -gt 1){ Err 'anchor_neck_top' 'moved more than 1 unit up or down: the head (and every hat) sits on it, so its height is fixed' }
if($A['hip_near'] -and $A['hip_far'] -and [math]::Abs($A['hip_near'][1]-$A['hip_far'][1]) -gt 3){ Warn 'anchors' 'the two hip anchors are at different heights (more than 0.3 units apart)' }
$LEN=@{}
foreach($side in 'near','far'){ $sh=$A["shoulder_$side"]; $el=$A["elbow_$side"]; $wr=$A["wrist_$side"]; if($sh -and $el -and $wr){ $LEN["arm_$side"]=@((Dist $sh $el),(Dist $el $wr)); $segLen=($LEN["arm_$side"][0]+$LEN["arm_$side"][1])/10
  foreach($r in $REACH){ $dd=Dist @((GX $sh[0]),(GY $sh[1])) @($r[1],$r[2]); if($dd -gt $segLen*.995){ Err "arm_$side" ("arm (shoulder to wrist {0:0.0} units) cannot reach the {1} ({2:0.0} units away): lengthen the arm or move the shoulder" -f $segLen,$r[0],$dd) } } } }
foreach($side in 'near','far'){ $hp=$A["hip_$side"]; $kn=$A["knee_$side"]; $an=$A["ankle_$side"]; if($hp -and $kn -and $an){ $LEN["leg_$side"]=@((Dist $hp $kn),(Dist $kn $an)); $segLen=$LEN["leg_$side"][0]+$LEN["leg_$side"][1]; $dd=Dist $an $hp; if($dd/$segLen -lt .97){ Warn "leg_$side" ("standing, the knee is bent more than a soft bend ({0:0}% of the leg's length used): the pose would look crouched" -f (100*$dd/$segLen)) } } }
if($anchOK){ Ok "anchors: all $($ANCH.Count) present once; arm reach covers the rod grip, cast and relaxed hands" }

# ---------- one shape layer (body part, garment piece or shading): the structural rules shared by all
function ReadLayer($id,$gn,$req,$what){
  $kids=@($gn.ChildNodes | Where-Object { $_.NodeType -eq 'Element' })
  foreach($k in $kids){ if($ALLOWED_IN_PART -notcontains $k.LocalName){ if($k.LocalName -eq 'g'){ Err $id 'contains a sub-group; put the shape directly in the layer (ungroup it)' } else { Err $id "contains a <$($k.LocalName)>; a $what layer may only hold ONE <path> (Inkscape: Path > Object to Path; Illustrator: Object > Expand / Compound Path)" } } }
  $paths=@($kids | Where-Object { $_.LocalName -eq 'path' })
  if($paths.Count -eq 0){ if($req -and -not $Empty){ Err $id "empty: draw one closed shape in this layer" }; return $null }
  if($paths.Count -gt 1){ Err $id "has $($paths.Count) separate paths; combine them into ONE path (Inkscape: Path > Combine; Illustrator: Make Compound Path)" }
  $p=$paths[0]; $st=($p.GetAttribute('style')+';stroke:'+$p.GetAttribute('stroke')).ToLower()
  if($st -match 'stroke:\s*(?!none|;|$)#?[a-z0-9]' -and $st -notmatch 'stroke-width:\s*0[;\s]'){ Warn $id 'has a stroke (outline); the game ignores it' }
  if(($p.GetAttribute('fill')+$p.GetAttribute('style')) -match 'url\(#'){ Warn $id 'uses a gradient or pattern fill; the game ignores it (flat fills only)' }
  foreach($att in 'filter','mask','clip-path'){ if($p.GetAttribute($att) -or $p.GetAttribute('style') -match "$att\s*:"){ Warn $id "uses $att; the game ignores it" } }
  $fl=Flatten $p.GetAttribute('d'); if($fl.err){ Err $id $fl.err; return $null }
  foreach($sp2 in $fl.subs){ if(-not $sp2.closed){ Err $id 'the path is not closed: join the last node to the first (Inkscape: Path > Close)'; return $null } }
  if($fl.nodes -gt 150){ Err $id "too complex ($($fl.nodes) nodes; maximum 150, target under 60): simplify it" } elseif($fl.nodes -gt 60){ Warn $id "$($fl.nodes) nodes; under 60 keeps the game fast" }
  foreach($q in (AllPts $fl)){ if($q[0] -lt 0 -or $q[1] -lt 0 -or $q[0] -gt 800 -or $q[1] -gt 760){ Err $id 'goes outside the canvas'; break } }
  return $fl }
function JointRules($id,$fl,$pt,$what){ $kind=$pt[4]; $pv=$A[$pt[1]]; $en=$(if($pt[2]){$A[$pt[2]]}else{$null}); $pts=AllPts $fl
  if($kind -ne 'neck'){ foreach($q in $pts){ if([math]::Pow($q[0]-$HEAD.cx,2)+[math]::Pow($q[1]-$HEAD.cy,2) -lt [math]::Pow($HEAD.r-8,2)){ Err $id 'reaches into the head zone (the game draws the head, hair and hats there)'; break } } }
  if($id -like '*_shin'){ $maxy=($pts|%{$_[1]}|Measure-Object -Maximum).Maximum; if($maxy -gt (PY -0.5)){ Err $id 'reaches the floor; end the lower leg inside the shoe, at least half a unit above the floor' } }
  if($pv -and -not (Inside $fl $pv[0] $pv[1])){ Err $id "does not contain its pivot anchor ($($pt[1])): the $what must surround the joint it turns around" }
  if($en -and -not (Inside $fl $en[0] $en[1])){ Err $id "does not contain its end anchor ($($pt[2]))" }
  if($kind -eq 'limb' -and $pv -and $en){ $L=Dist $pv $en; $ux=($en[0]-$pv[0])/$L; $uy=($en[1]-$pv[1])/$L
    if(-not (Inside $fl ($en[0]+$ux*10) ($en[1]+$uy*10))){ Err $id "must extend about 1 unit past its end joint ($($pt[2])) so the joint never shows a gap when it bends" }
    if(-not (Inside $fl ($pv[0]-$ux*6) ($pv[1]-$uy*6))){ Err $id "must extend a little behind its pivot joint ($($pt[1])) to overlap the part above" } }
  if($kind -eq 'pelvis' -and $A['hip_center'] -and -not (Inside $fl $A['hip_center'][0] ($A['hip_center'][1]-15))){ Err $id 'must reach about 1.5 units above hip level to overlap the torso (no gap at the waist)' }
  if($kind -eq 'torso' -and $A['hip_center'] -and -not (Inside $fl $A['hip_center'][0] ($A['hip_center'][1]-2))){ Err $id 'must reach down to hip level to overlap the pelvis' }
  if($kind -eq 'neck' -and $A['neck_base'] -and -not (Inside $fl $A['neck_base'][0] ($A['neck_base'][1]+8))){ Err $id 'must reach about 1 unit down into the torso' }
  if($kind -eq 'seat' -and $A['hip_near'] -and -not (Inside $fl $A['hip_near'][0] ($A['hip_near'][1]+30))){ Warn $id 'should cover the top of the near thigh (about 3 units below the hip) so the seat flows into the thigh' }
  if($kind -eq 'shoulder' -and $A['shoulder_near'] -and -not (Inside $fl $A['shoulder_near'][0] ($A['shoulder_near'][1]-15))){ Warn $id 'should cover the top of the near upper arm (about 1.5 units above the shoulder joint)' } }

# ---------- body parts
$BODY=@{}
foreach($pt in $PARTS){ $id=$pt[0]; $gn=$G[$id]
  if(-not $gn){ if($pt[3]){ Err $id 'layer missing (do not delete or rename template layers)' }; continue }
  try { $fl=ReadLayer $id $gn $pt[3] 'body part'; if($fl){ $BODY[$id]=$fl; JointRules $id $fl $pt 'part' } } catch { Err $id "the validator could not check this layer ($($_.Exception.Message.Split([char]10)[0])); please report it" } }
if($BODY.Count){ Ok "$($BODY.Count) body part(s) read and checked" }

# ---------- garments: garment_<outfit>_<body part> replaces it; garment_<outfit>_over_<body part> is drawn over it (the body still shows, e.g. a
# short sleeve over a bare arm); garment_<outfit>_detail_<body part>_<name> is a collar, cuff, placket, hem or stripe attached to that part
$GAR=@{}
if($G['garments']){ foreach($gn in $G['garments'].SelectNodes("./*[local-name()='g'][@id]")){ $id=$gn.GetAttribute('id')
  if($id -notmatch '^garment_([a-z0-9]+)_(.+)$'){ Err $id 'garment layers are named garment_<outfit>_<body part>, garment_<outfit>_over_<body part> or garment_<outfit>_detail_<body part>_<name>'; continue }
  $outfit=$Matches[1]; $rest=$Matches[2]; $mode='replace'; $bone=$rest
  if($rest -like 'over_*'){ $mode='over'; $bone=$rest.Substring(5) } elseif($rest -like 'detail_*'){ $mode='detail'; $bone=$null; foreach($p in $PARTS){ if($rest -like ('detail_'+$p[0]+'_*')){ $bone=$p[0] } }; if(-not $bone){ if(@($gn.ChildNodes | Where-Object { $_.NodeType -eq 'Element' -and $_.LocalName -ne 'desc' }).Count){ Err $id 'a detail must name the body part it is attached to: garment_<outfit>_detail_<body part>_<name> (e.g. garment_shirt_detail_body_torso_collar)' }; continue } }
  if(-not $PART.ContainsKey($bone)){ Err $id "'$bone' is not a body part name"; continue }
  try { $fl=ReadLayer $id $gn $false 'garment'; if(-not $fl){ continue } } catch { Err $id "the validator could not check this layer ($($_.Exception.Message.Split([char]10)[0]))"; continue }
  $pt=$PART[$bone]
  if($mode -eq 'replace'){ JointRules $id $fl $pt 'garment piece'; if($BODY.ContainsKey($bone)){ $bp=AllPts $BODY[$bone]; $out=@($bp | Where-Object { -not (Inside $fl $_[0] $_[1]) }).Count; if($out -gt $bp.Count*.1){ Err $id ("replaces '$bone' but is smaller than it ({0} of {1} outline points outside): the skin or body would show through. Make it cover the part, or name it garment_{2}_over_{3} so the body is drawn under it" -f $out,$bp.Count,$outfit,$bone) } } }
  else { $pv=$A[$pt[1]]; if($BODY.ContainsKey($bone)){ $mine=AllPts $fl; $touch=@($mine | Where-Object { Inside $BODY[$bone] $_[0] $_[1] }).Count; if($touch -eq 0){ Err $id "does not touch '$bone' at all: it would float, disconnected from the body" } }
    if($mode -eq 'over' -and $pv -and $pt[4] -eq 'limb' -and -not (Inside $fl $pv[0] $pv[1])){ Warn $id "covers part of '$bone' but not its pivot joint ($($pt[1])): fine for a cuff, check a short sleeve really starts at the shoulder" } }
  if(-not $GAR.ContainsKey($outfit)){ $GAR[$outfit]=@{} }; if($mode -eq 'replace'){ $GAR[$outfit][$bone]=$fl } } }
if($GAR.Count){ Ok "garments read: $(@($GAR.Keys) -join ', ')" }

# ---------- shading (optional): shade_<body part>, combined by the game into one shading pass; must stay inside its part
if($G['shading']){ foreach($gn in $G['shading'].SelectNodes("./*[local-name()='g'][@id]")){ $id=$gn.GetAttribute('id'); if($id -notmatch '^shade_(.+)$'){ Err $id 'shading layers are named shade_<body part>'; continue }; $bone=$Matches[1]; if(-not $PART.ContainsKey($bone)){ Err $id "'$bone' is not a body part name"; continue }
  try { $fl=ReadLayer $id $gn $false 'shading' } catch { Err $id 'could not be checked'; continue }; if(-not $fl -or -not $BODY.ContainsKey($bone)){ continue }
  $mine=AllPts $fl; $out=@($mine | Where-Object { -not (Inside $BODY[$bone] $_[0] $_[1]) }).Count; if($out -gt $mine.Count*.1){ Err $id ("spills outside '$bone' ({0} of {1} points): shading must stay inside its part, or it shows as a dark shape in the air when the part turns" -f $out,$mine.Count) } } }

# ---------- POSE SIMULATION: every limb turned rigidly into the game's poses; a ring of points just inside the limb's width around each joint must stay
# covered by the parts that meet there. This finds gaps (the outside of a bend opening up). Seams, outline bumps and overlaps that stay covered are
# left to the visual review of the pose sheets at Gate 3.
function PoseCheck($label,$set){ if(-not $anchOK){ return }; $bad=0
  foreach($side in 'near','far'){ if(-not ($set["arm_${side}_upper"] -and $set["arm_${side}_fore"] -and $LEN["arm_$side"])){ continue }
    $sh=$A["shoulder_$side"]; $el0=$A["elbow_$side"]; $wr0=$A["wrist_$side"]; $l1=$LEN["arm_$side"][0]; $l2=$LEN["arm_$side"][1]
    $r=.85*[math]::Min((HalfWidth $set["arm_${side}_upper"] $el0),(HalfWidth $set["arm_${side}_fore"] $el0)); $tight=[math]::Sqrt($l1*$l1+$l2*$l2-2*$l1*$l2*[math]::Cos(35*[math]::PI/180))
    $poses=[ordered]@{ 'rod grip'=@((PX 9),(PY -35)); 'cast wind-up'=@((PX 4),(PY -41)); 'reeling'=@((PX 9.5),(PY -34)); 'hard elbow bend (35 degrees)'=@(($sh[0]+$tight*0.6),($sh[1]-$tight*0.8)) }
    foreach($pn in $poses.Keys){ $tg=$poses[$pn]; $el=IK $sh $tg $l1 $l2 1; $wr=EndOf $el $l2 $tg
      $cov=@((Turn $set["arm_${side}_upper"] $sh $el0 $sh $el),(Turn $set["arm_${side}_fore"] $el0 $wr0 $el $wr)); if($BODY["cover_elbow_$side"]){ $cov+=(Turn $BODY["cover_elbow_$side"] $el0 $wr0 $el $wr) }
      $miss=Ring $cov $el $r; if($miss){ Err "$label arm_$side" "in the '$pn' pose the elbow opens a gap ($miss of 32 test points around the joint uncovered): give both parts fuller rounded ends that overlap the elbow"; $bad++ } } }
  foreach($side in 'near','far'){ if(-not ($set["leg_${side}_thigh"] -and $set["leg_${side}_shin"] -and $LEN["leg_$side"])){ continue }
    $hp=$A["hip_$side"]; $kn0=$A["knee_$side"]; $an0=$A["ankle_$side"]; $l1=$LEN["leg_$side"][0]; $l2=$LEN["leg_$side"][1]
    $r=.85*[math]::Min((HalfWidth $set["leg_${side}_thigh"] $kn0),(HalfWidth $set["leg_${side}_shin"] $kn0))
    $sKn=@(($hp[0]+$l1),$hp[1]); $sAn=@($sKn[0],($sKn[1]+$l2)); $dd=.7*($l1+$l2); $cHip=@($hp[0],($an0[1]-[math]::Sqrt([math]::Max(1,$dd*$dd-[math]::Pow($an0[0]-$hp[0],2))))); $cKn=IK $cHip $an0 $l1 $l2 -1
    $legPoses=[ordered]@{ 'sitting'=@($hp,$sKn,$sAn); 'deep knee bend'=@($cHip,$cKn,$an0) }
    foreach($pn in $legPoses.Keys){ $h1=$legPoses[$pn][0]; $k1=$legPoses[$pn][1]; $a1=$legPoses[$pn][2]
      $Th=Turn $set["leg_${side}_thigh"] $hp $kn0 $h1 $k1; $cov=@($Th,(Turn $set["leg_${side}_shin"] $kn0 $an0 $k1 $a1)); if($BODY["cover_knee_$side"]){ $cov+=(Turn $BODY["cover_knee_$side"] $kn0 $an0 $k1 $a1) }
      $miss=Ring $cov $k1 $r; if($miss){ Err "$label leg_$side" "in the '$pn' pose the knee opens a gap ($miss of 32 test points uncovered): fuller rounded ends at the knee"; $bad++ }
      if($side -eq 'near' -and $set['body_pelvis']){ $dy=$h1[1]-$hp[1]; $seat=$(if($pn -eq 'sitting' -and $BODY['overlay_seat_sit']){$BODY['overlay_seat_sit']}else{$BODY['overlay_seat_stand']}); $hip=@((ShiftShape $set['body_pelvis'] 0 $dy),$Th); if($seat){ $hip+=(ShiftShape $seat 0 $dy) }
        $miss=Ring $hip $h1 (.8*(HalfWidth $set['leg_near_thigh'] $hp)); if($miss){ Err "$label hip" "in the '$pn' pose the top of the near thigh separates from the pelvis ($miss of 32 points uncovered): extend the pelvis or the seat overlay over the thigh top, or draw overlay_seat_sit"; $bad++ } } } }
  if($set['arm_near_upper'] -and $set['body_torso'] -and $LEN['arm_near']){ $sh=$A['shoulder_near']; $el=IK $sh @((PX 9),(PY -35)) $LEN['arm_near'][0] $LEN['arm_near'][1] 1
    $cov=@((Turn $set['arm_near_upper'] $sh $A['elbow_near'] $sh $el),$set['body_torso']); if($BODY['overlay_shoulder_near']){ $cov+=$BODY['overlay_shoulder_near'] }
    $miss=Ring $cov $sh (.8*(HalfWidth $set['arm_near_upper'] $sh)); if($miss){ Err "$label shoulder" "in the 'rod grip' pose the upper arm's root separates from the shoulder ($miss of 32 points uncovered): a fuller shoulder cap, or a larger overlay_shoulder_near"; $bad++ } }
  if($bad -eq 0){ Ok "${label}: no joint gaps in rod grip, cast, reeling, a hard elbow bend, sitting or a deep knee bend" } }
if($BODY.Count -and -not $Empty){ PoseCheck 'pose check, body' $BODY }
foreach($o in $GAR.Keys){ $set=@{}; foreach($k in $BODY.Keys){ $set[$k]=$BODY[$k] }; foreach($k in $GAR[$o].Keys){ $set[$k]=$GAR[$o][$k] }; PoseCheck "pose check, $o" $set }

# ---------- report
Write-Output "Driftline artwork check: $(Split-Path $File -Leaf) (sha256 $hash)"
$script:errs | ForEach-Object { Write-Output $_ }; $script:warns | ForEach-Object { Write-Output $_ }; $script:oks | ForEach-Object { Write-Output $_ }
Write-Output ("{0} error(s), {1} warning(s)" -f $script:errs.Count,$script:warns.Count)
if($script:errs.Count){ exit 1 } else { exit 0 }
