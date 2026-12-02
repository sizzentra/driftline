// =====================================================================
// 0.4.9 hair and body shapes, rebuilt (director, 2026-11-19: "Hair and body shape/design has been a huge problem for you ... figure out
// why it hasn't been working").
// Why it failed (from this project's history and how character artists work):
//  - Hair was drawn as thin shapes hugging the skull: about half a unit of thickness over a 7.5-unit head. Real (and good stylised) hair is
//    a VOLUME that sits above the skull, with a hairline and parting that frame the face; ours read as painted-on caps and helmets.
//  - Every style was a separate hand-placed polygon with its own magic numbers, patched later in other files (hat fitting, curls, spikes),
//    so styles never shared proportions and each fix broke another.
//  - Body builds only stretched one torso ±20% sideways, which disappears in a silhouette: a build must be readable as a solid shape.
// The fix:
//  - One parametric hair system for every style: an outline around the skull with volume (most at the crown, less at the hairline and
//    nape), a hairline at the temple, a back length (ear, nape, jaw, shoulder, mid-back), an optional fringe, side swoop or spikes, curl
//    lobes, and extras (bun, ponytail, top knot, braid, mohawk). Shading is shared: lit crown, darker underside, a sheen band, a few
//    strand lines that follow the flow. Long back hair is drawn behind the body, the rest on the head.
//  - Builds change the side profile itself: chest, upper back, waist, seat and belly (plus limb weight), and female anglers get a waist
//    and hips, so each build reads as its own silhouette.
// Head space: skull centre (0,-56), radius 7.5, face toward +x, eye (4.4,-57), ear (-1.8,-55.4). Under a hat everything above y -63.9 is
// clipped by the caller and extras above the brim are skipped.
// =====================================================================
var A3SHAPE0={bk:0,wa:0,se:0,ch:0,bu:0}, A3SHAPE=A3SHAPE0;
/* body types, rebuilt as named controls, one table per body (director, 2026-11-30: seven genuinely different silhouettes for both).
   The angler is only ever seen from the side, so "wide" shows as depth: w = torso depth front to back, l = leg length, tl = torso (and arm)
   length, aw = arm thickness, th = thigh, ca = calf, nk = neck thickness, belly = how far the belly carries forward; sh = the profile:
   bk upper back / shoulder blade, wa waist (+ = narrower), se seat, ch chest, bu bust. Women have their own values, tuned on their own. */
const A3BODY={
  m:{ average:{sw:0,w:1,l:1,tl:1,aw:1,th:1,ca:1,nk:1,belly:0,sp:.45,sh:{bk:0,wa:0,se:0,ch:0}},
      slim:{sw:-.5,w:.8,l:1,tl:1,aw:.78,th:.82,ca:.84,nk:.86,belly:0,sp:.2,sh:{bk:-.4,wa:.2,se:-.3,ch:-.6}},
      athletic:{sw:1.1,w:1.04,l:1,tl:1.02,aw:1.3,th:1.26,ca:1.22,nk:1.15,belly:0,sp:.4,sh:{bk:1.1,wa:.9,se:0,ch:1.7}},
      broad:{sw:2,w:1.3,l:1,tl:1.03,aw:1.32,th:1.2,ca:1.12,nk:1.4,belly:0,sp:.4,sh:{bk:1.9,wa:-.2,se:0,ch:1.9}},
      sturdy:{sw:1,w:1.3,l:.95,tl:.98,aw:1.36,th:1.48,ca:1.32,nk:1.3,belly:.4,sp:.9,sh:{bk:1.1,wa:-1.8,se:.4,ch:1}},
      tall:{sw:0,w:1,l:1.16,tl:1.08,aw:1,th:1,ca:1,nk:1,belly:0,sp:.4,sh:{bk:0,wa:.1,se:0,ch:.1}},
      petite:{sw:-.1,w:.96,l:.86,tl:.92,aw:.94,th:.95,ca:.94,nk:.95,belly:0,sp:.35,sh:{bk:-.1,wa:.1,se:0,ch:-.1}} },
  f:{ average:{sw:-.3,w:.96,l:1,tl:.98,aw:.9,th:1.1,ca:.98,nk:.88,belly:0,sp:1.05,sh:{bk:-.2,wa:.2,se:.2,ch:0,bu:1.5}},
      slim:{sw:-.6,w:.78,l:1,tl:.98,aw:.74,th:.88,ca:.84,nk:.8,belly:0,sp:.45,sh:{bk:-.5,wa:.4,se:0,ch:-.5,bu:1.1}},
      athletic:{sw:.9,w:1,l:1.01,tl:1,aw:1.2,th:1.3,ca:1.2,nk:1,belly:0,sp:.6,sh:{bk:1,wa:.9,se:.1,ch:.9,bu:1.2}},
      broad:{sw:1.6,w:1.28,l:1,tl:1.02,aw:1.28,th:1.26,ca:1.1,nk:1.2,belly:0,sp:.8,sh:{bk:1.8,wa:0,se:.2,ch:1.4,bu:1.3}},
      sturdy:{sw:.9,w:1.3,l:.95,tl:.97,aw:1.34,th:1.55,ca:1.32,nk:1.18,belly:.35,sp:1.2,sh:{bk:1,wa:-1.4,se:.4,ch:.9,bu:1.6}},
      tall:{sw:-.3,w:.96,l:1.16,tl:1.06,aw:.9,th:1.1,ca:.98,nk:.88,belly:0,sp:.8,sh:{bk:-.2,wa:.4,se:.2,ch:0,bu:1.5}},
      petite:{sw:-.4,w:.92,l:.86,tl:.92,aw:.86,th:1.06,ca:.94,nk:.86,belly:0,sp:.75,sh:{bk:-.2,wa:.4,se:.2,ch:0,bu:1.4}} } };
for(const b of BUILDS){ const v=A3BODY.m[b[0]]; if(v) Object.assign(b[2],{w:v.w,l:v.l,lw:v.aw,belly:v.belly,shape:v.sh}); }
/* the base bodies' own table (director and ChatGPT, round 1, 2026-12-01: "several body types still look like the same narrow body with
   different chest and belly protrusions"): each build is fuller as a whole frame (back, waist, seat, thighs, arms) instead of only in front;
   all arms about 8% thicker and the heavier builds 10 to 15% more; thighs 10% wider where they join the hip. The game's table is unchanged. */
const A3BODYB=(()=>{ const T=JSON.parse(JSON.stringify(A3BODY)), set=(g,id,o)=>{ const b=T[g][id]; for(const k in o){ if(k==='sh') Object.assign(b.sh,o.sh); else b[k]=o[k]; } };
  set('m','slim',{w:.75}); set('m','petite',{tl:.9,l:.88}); set('m','athletic',{th:1.56,aw:1.46,sh:{ch:1.45,bk:1.8}}); /* round 2: athletic 10-15% more arm and thigh, fuller shoulders and back */
  set('m','broad',{w:1.36,th:1.3,sh:{bk:2.5,ch:1.4,wa:-.4,se:.3}}); set('m','sturdy',{belly:.3,th:1.74,sh:{wa:-2.6,se:.85}}); /* round 2: broad depth moved from the front to the back, pelvis and thighs; sturdy a smaller belly, wider waist and pelvis, fuller thighs */
  set('f','slim',{w:.74}); set('f','petite',{tl:.9,l:.88}); set('f','athletic',{th:1.57,aw:1.34,sh:{bk:1.6}});
  set('f','broad',{w:1.24,th:1.48,sh:{bu:1.05,bk:2.3,wa:-.4,se:.75}}); set('f','sturdy',{belly:.31,th:1.74,sh:{bu:1.3,wa:-2.3,se:.6}});
  for(const g of ['m','f']) for(const id in T[g]){ const b=T[g][id]; b.aw*=1.08+Math.max(0,b.aw-1)*.4; b.th*=1.1; b.ca*=1.04; }
  return T; })();
function a3Build(id,f){ const T=(A3FLAT?A3BODYB:A3BODY)[f?'f':'m'], b=T[id]||T.average; return b.B||(b.B={sw:b.sw||0,sp:b.sp||0,w:b.w,l:b.l,tl:b.tl,al:b.tl,lw:b.aw,th:b.th,ca:b.ca,nk:b.nk,belly:b.belly,shape:(s=>{ s.bk+=b.belly*.35; s.se+=b.belly*.3; return s; })(Object.assign({bk:0,wa:0,se:0,ch:0,bu:0},b.sh))}); } /* fullness reaches the back and seat too */
// ---------- hair ----------
// vol: thickness above the skull at the crown; front: 'none' | 'fringe' | 'side' | 'spikes' | 'quiff'; back: y where the back hair ends
// (-52 nape, -50 jaw, -46 shoulder, -40 mid-back); bw: thickness of hanging back hair; curl: lobed edge; ear: hair covers the ear;
// cap: 'shave' (sides shaved, only a top strip), 'thin' (a buzz); x: extra ('bun','pony','knot','braid','mohawk')
const HAIR_P={
  short:{vol:1.1,front:'quiff',back:-52.5}, buzz:{vol:.25,front:'none',back:-53,cap:'thin'}, long:{vol:1.2,front:'side',back:-40,bw:3.2},
  ponytail:{vol:.8,front:'none',back:-53,x:'pony'}, bun:{vol:.8,front:'none',back:-53,x:'bun'}, curly:{vol:2.4,front:'fringe',back:-51,curl:1,ear:1},
  coils:{vol:2.4,front:'fringe',back:-51,curl:1,ear:1}, spiky:{vol:1.3,front:'spikes',back:-52.5}, bald:null,
  sidepart:{vol:1.4,front:'side',back:-52.5}, bob:{vol:1.5,front:'fringe',back:-50.2,bw:2.4,ear:1}, pixie:{vol:.9,front:'fringe',back:-53},
  wavy:{vol:1.7,front:'side',back:-42,bw:3.6,wave:1}, braid:{vol:.8,front:'none',back:-53,x:'braid'}, topknot:{vol:.6,front:'none',back:-53,x:'knot'},
  mullet:{vol:1,front:'quiff',back:-46,bw:2}, undercut:{vol:2,front:'quiff',back:-55,cap:'shave'}, mohawk:{vol:0,front:'none',back:-55,cap:'shave',x:'mohawk'},
  afro:{vol:4.4,front:'fringe',back:-50.5,curl:1.6,ear:1},
  /* more styles for women (director, 2026-11-30: "we also need more woman options for stuff like hair") */
  lob:{vol:1.4,front:'side',back:-46.5,bw:2.8}, curtain:{vol:1.3,front:'fringe',back:-40,bw:3.4}, longcurly:{vol:2,front:'fringe',back:-41,bw:4.2,wave:1,curl:.8,ear:1},
  highpony:{vol:.7,front:'none',back:-53,x:'hpony'}, pigtails:{vol:.8,front:'fringe',back:-53,x:'pigs'}, spacebuns:{vol:.8,front:'fringe',back:-53,x:'buns2'}
};
const HC={x:0,y:-56,r:7.5}, HAIR_HAT_VOL=1.1; /* C32: the most volume hair keeps under a hat */
// volume around the skull by angle (0 = front, -π/2 = top, ±π = back): most at the crown, less at the hairline and nape
function hairVolAt(a){ const d=Math.abs(a-(-1.85)); return Math.max(.2,1-Math.pow(d/2.2,2)); }
function hairOutline(P){ const pts=[], a0=-.62, a1=-Math.PI-.95; /* from the hairline over the top to the nape */
  for(let i=0;i<=26;i++){ const a=a0+(a1-a0)*i/26; let r=HC.r+P.vol*hairVolAt(a); if(P.curl) r+=P.curl*.55*Math.max(0,Math.sin(i*1.6))*hairVolAt(a); pts.push([HC.x+Math.cos(a)*r,HC.y+Math.sin(a)*r]); }
  return pts; }
function hairShade(c,hairC,D,top,bot){ const g2=c.createLinearGradient(-3,top,3,bot); g2.addColorStop(0,D(mix(hairC,'#ffffff',.3))); g2.addColorStop(.4,D(hairC)); g2.addColorStop(1,D(mix(hairC,'#000000',.38))); return g2; }
drawHair3=(function(_old){ return function(c,hs,hair,hairC,D,t){ if(hs==='curly'||hs==='coils'){ drawCurly3(c,hair,hairC,D,t); return; } /* C32: curly is the hand-drawn clusters again */
  const P0=HAIR_P[hs]===undefined?HAIR_P.short:HAIR_P[hs]; /* an unknown style draws as short hair */
  /* C32 no hair through hats: under a hat big hair is pressed flat to the head, so nothing bulges out around the brim or gets cut flat */
  const P=A3HATON&&P0&&P0.vol>HAIR_HAT_VOL?Object.assign({},P0,{vol:HAIR_HAT_VOL,curl:P0.curl?P0.curl*.6:0}):P0; if(P===null){ c.fillStyle='rgba(255,255,255,.22)'; c.beginPath(); c.ellipse(2,-61.4,2.6,1.1,-.3,0,7); c.fill(); return; }
  const dk=D(mix(hairC,'#000000',.32)), lt=D(mix(hairC,'#ffffff',.32)), fill=hairShade(c,hairC,D,-66,-48);
  // shaved sides: a soft short layer over the whole cap
  if(P.cap==='shave'||P.cap==='thin'){ c.save(); c.globalAlpha*=P.cap==='thin'?.85:.45; c.fillStyle=D(hairC); c.beginPath(); c.arc(HC.x,HC.y,HC.r+.25,-.62,-Math.PI-.95,true); c.lineTo(-3.4,-53.6); c.lineTo(-1.2,-58.4); c.lineTo(3.2,-60.2); c.closePath(); c.fill(); c.restore(); if(P.cap==='thin') return; }
  // the main mass: outline over the top and back, then in along the nape, behind the ear (or over it) and along the temple to the hairline
  const O=P.cap==='shave'?hairOutline(P).slice(0,14):hairOutline(P), last=O[O.length-1];
  c.fillStyle=fill; c.beginPath(); c.moveTo(O[0][0],O[0][1]); for(const p of O) c.lineTo(p[0],p[1]);
  if(P.cap==='shave'){ c.lineTo(-5,-60.8); c.quadraticCurveTo(0,-62.6,4.2,-61.2); }
  else { const by=Math.max(P.back,last[1]); c.lineTo(Math.min(last[0],-6.8),by); if(P.ear){ c.quadraticCurveTo(-4,by+.6,.4,Math.max(by,-51)); c.quadraticCurveTo(1.2,-55,2.6,-58.8); } else { c.quadraticCurveTo(-4.6,by,-3.6,-53.4); c.quadraticCurveTo(-3.2,-57.4,-1.2,-58.6); c.lineTo(2.6,-59.6); } }
  c.lineTo(4.6,-60.6); c.closePath(); c.fill();
  hairTexture(c,P,hairC,D); /* C32: fine strands inside the main mass, so it reads as hair, not paint */
  // the front: a quiff lifts at the hairline, a fringe falls to the brows, a side part sweeps across, spikes break the outline
  c.fillStyle=fill;
  if(P.front==='quiff'){ c.beginPath(); c.moveTo(1.4,-63.4-P.vol*.3); c.quadraticCurveTo(5.4,-64.2-P.vol*.25,6.7,-61.4); c.quadraticCurveTo(5.6,-60.7,4.2,-60.8); c.lineTo(1.8,-61.4); c.closePath(); c.fill(); }
  else if(P.front==='fringe'){ c.beginPath(); c.moveTo(0,-64-P.vol*.3); c.quadraticCurveTo(6.6,-64.2-P.vol*.2,7.5+P.vol*.25,-60); c.lineTo(6.6,-59.6); c.lineTo(6,-60.4); c.lineTo(5.2,-59.4); c.lineTo(4.4,-60.2); c.lineTo(3.4,-59.6); c.lineTo(2.4,-61); c.closePath(); c.fill(); }
  else if(P.front==='side'){ c.beginPath(); c.moveTo(-3,-64-P.vol*.5); c.bezierCurveTo(2.6,-66.4-P.vol*.3,7.4,-64.4,8.1,-60.4); c.quadraticCurveTo(7,-59.2,5.6,-59.9); c.quadraticCurveTo(3.4,-62.2,-.6,-62.4); c.closePath(); c.fill();
    c.strokeStyle=dk; c.lineWidth=.32; c.beginPath(); c.moveTo(-2.2,-63.8-P.vol*.4); c.quadraticCurveTo(3.4,-64.8,7.2,-60.8); c.stroke(); }
  else if(P.front==='spikes'&&!A3HATON){ for(let i=0;i<6;i++){ const a=-.75-i*.42, r0=HC.r+P.vol*hairVolAt(a)*.8, r1=r0+2.6+(i%2)*1.2; c.beginPath(); c.moveTo(Math.cos(a-.2)*r0,HC.y+Math.sin(a-.2)*r0); c.lineTo(Math.cos(a+.08)*r1,HC.y+Math.sin(a+.08)*r1); c.lineTo(Math.cos(a+.28)*r0,HC.y+Math.sin(a+.28)*r0); c.closePath(); c.fill(); } }
  // shared finish: a sheen band across the crown and strand lines that follow the flow back and down
  c.save(); c.globalAlpha*=.4; c.strokeStyle=lt; c.lineWidth=.7; c.beginPath(); c.arc(HC.x,HC.y,HC.r+P.vol*.55,-2.35,-1.15); c.stroke(); c.restore();
  if(P.curl){ c.fillStyle=fill; for(let i=0;i<O.length;i+=2){ const p=O[i], a=Math.atan2(p[1]-HC.y,p[0]-HC.x); if(p[1]>-50.5) continue; c.beginPath(); c.arc(p[0]-Math.cos(a)*.4,p[1]-Math.sin(a)*.4,.9+P.curl*.9*hairVolAt(a),0,7); c.fill(); } /* a cloud of curls along the edge */
    c.strokeStyle=v3rgba(dk,.5); c.lineWidth=.3; for(let i=0;i<9;i++){ const a=-.8-i*.32, r=HC.r+P.vol*hairVolAt(a)*.6; c.beginPath(); c.arc(Math.cos(a)*r,HC.y+Math.sin(a)*r,.9,0,5); c.stroke(); } }
  // extras on top of the head (hidden under a hat)
  if(!A3HATON){
    if(P.x==='bun'){ c.fillStyle=fill; c.beginPath(); c.arc(-3.4,-65.4,3.4,0,7); c.fill(); c.strokeStyle=dk; c.lineWidth=.35; c.beginPath(); c.arc(-3.4,-65.4,2,.4,3.4); c.stroke(); }
    if(P.x==='buns2'){ c.fillStyle=fill; for(const [bx,by,br] of [[-4.9,-64.3,2.7],[1.2,-66.3,2.4]]){ c.beginPath(); c.arc(bx,by,br,0,7); c.fill(); c.strokeStyle=dk; c.lineWidth=.32; c.beginPath(); c.arc(bx,by,br*.6,.4,3.4); c.stroke(); } }
    if(P.x==='knot'){ c.fillStyle=fill; c.beginPath(); c.arc(-1.2,-64.9,2.4,0,7); c.fill(); c.fillStyle=dk; c.fillRect(-2.6,-63,2.8,.6); }
    if(P.x==='mohawk'){ c.fillStyle=fill; c.beginPath(); const a0=-2.4, a1=-1.05; c.moveTo(Math.cos(a0)*7.6,HC.y+Math.sin(a0)*7.6); for(let i=0;i<=8;i++){ const a=a0+(a1-a0)*i/8, R=7.6+(i%2?1.4:3.6); c.lineTo(Math.cos(a)*R,HC.y+Math.sin(a)*R); } c.lineTo(Math.cos(a1)*7.6,HC.y+Math.sin(a1)*7.6); c.closePath(); c.fill(); } }
}; })(drawHair3);
// C32 light texturing (Cam, 2026-11-20: "light texturing instead of a painted-on look"): clipped to the main mass just drawn, a dozen
// thin strands follow the flow from the crown back and down, alternating a lighter and a darker tone at low strength. Fixed positions,
// so nothing flickers and the cost is a few strokes.

function hairTexture(c,P,hairC,D){ if(!P||P.cap==='thin') return; const lt=D(mix(hairC,'#ffffff',.4)), dk=D(mix(hairC,'#000000',.45));
  c.save(); c.clip(); c.lineCap='round';
  for(let i=0;i<13;i++){ const a=-.75-i*.24, r=HC.r+P.vol*hairVolAt(a)*.85, a2=a-.55-(i%3)*.12, r2=HC.r-.6+P.vol*.3, mid=a-.28;
    c.strokeStyle=v3rgba(i%2?dk:lt,i%2?.36:.3); c.lineWidth=i%2?.28:.22; c.beginPath(); c.moveTo(Math.cos(a)*r,HC.y+Math.sin(a)*r);
    c.quadraticCurveTo(Math.cos(mid)*(r+.5),HC.y+Math.sin(mid)*(r+.5),Math.cos(a2)*r2,HC.y+Math.sin(a2)*r2); c.stroke(); }
  c.restore(); }
// C32 curly "back to how it was" (Cam): the hand-drawn curl clusters from 0.3.3.1 (restored from git, ak_side.js before ecf6d41).
// A top-heavy cap of curls, a couple falling toward the forehead, tight curls at the temple, a compact back to the nape; three tones and
// only a soft outline. Under a hat only the curls below the brim show, pulled in so nothing pokes out. Head centre (0,-56), radius 7.5.
const CURLY_LOBES=[ // x, y, rx, ry, rotation, curl type
  [-6.3,-52.6,1.6,1.7,-1.4,'S'],[-7.3,-55.8,1.9,2.0,-1.2,'C'],[-7.2,-59.4,2.0,2.1,-1.0,'P'],[-5.9,-62.6,2.4,2.2,-.6,'C'],
  [-3.2,-64.6,2.9,2.2,-.25,'S'],[.1,-65,3.0,2.2,-.05,'C'],[3.2,-64,2.8,2.1,.15,'S'],[-3.4,-60.8,2.4,2.1,.45,'P'],
  [1.2,-61.8,2.3,1.8,.2,'S'],[5.4,-61.5,2.4,1.8,.35,'C'],[.4,-58.6,1.4,1.3,.8,'C'],[6.8,-59.8,1.35,1.25,.7,'C'],
  [-1.9,-57,1.9,2.1,-1,'C'],[-2.4,-54.2,1.6,1.8,-1.2,'S'],[-4.4,-52.2,1.5,1.5,-1.3,'C']]; /* curls fall over the ear */
function curlyCap(c){ c.beginPath(); c.moveTo(6.6,-60.2); c.bezierCurveTo(7.4,-63.6,4.6,-66.4,0,-66.4); c.bezierCurveTo(-4.8,-66.4,-8.2,-63.4,-8.4,-58.6); c.bezierCurveTo(-8.5,-55,-7.8,-52.2,-6.2,-50.8); c.bezierCurveTo(-4.8,-51.2,-3.6,-52,-3.2,-53.2); c.bezierCurveTo(-2.4,-55.8,-1.4,-57.6,.6,-58.6); c.bezierCurveTo(2.6,-59.6,4.6,-59.6,6.6,-60.2); c.closePath(); }
function curlyLobes(){ if(!A3HATON) return CURLY_LOBES; return CURLY_LOBES.filter(L=>L[1]>-61.5).map(([x,y,rx,ry,r,ty])=>[x*.86,y+(y<-58?1:0),rx*.8,ry*.8,r,ty]); }
function curlyBase(c){ if(!A3HATON){ curlyCap(c); c.fill(); return; } c.save(); c.translate(0,-56); c.scale(.9,.92); c.translate(0,56); curlyCap(c); c.restore(); c.fill(); }
function drawCurly3(c,hair,hairC,D,t){ const LOBES=curlyLobes(), base=D(hairC), shade=D(mix(hairC,'#000000',.3)), light=D(mix(hairC,'#ffffff',.3)), line=D(mix(hairC,'#000000',.45));
  const lobe=(L,grow)=>{ const [x,y,rx,ry,r]=L; c.beginPath(); c.ellipse(x,y,rx+grow,ry+grow,r,0,7); };
  c.fillStyle=shade; curlyBase(c); for(const L of LOBES){ lobe(L,.32); c.fill(); }
  c.fillStyle=base; curlyBase(c); for(const L of LOBES){ lobe(L,0); c.fill(); }
  c.lineCap='round'; c.lineJoin='round';
  for(const [x,y,rx,ry,r,ty] of LOBES){ const s=Math.min(rx,ry), cs=Math.cos(r), sn=Math.sin(r), P=(u,v)=>[x+u*cs-v*sn,y+u*sn+v*cs];
    c.save(); c.beginPath(); c.ellipse(x,y,rx,ry,r,0,7); c.clip();
    c.fillStyle=v3rgba(shade,.7); c.beginPath(); c.ellipse(x+sn*s*.35,y+cs*s*.45,rx*.95,ry*.55,r,0,7); c.fill();
    c.fillStyle=base; c.beginPath(); c.ellipse(x-sn*s*.15,y-cs*s*.2,rx*.86,ry*.72,r,0,7); c.fill();
    c.strokeStyle=v3rgba(line,.75); c.lineWidth=.42; c.beginPath();
    if(ty==='C'){ c.ellipse(x,y,rx*.6,ry*.58,r,Math.PI*.15,Math.PI*1.35); }
    else if(ty==='S'){ const [a1,b1]=P(-rx*.55,ry*.2), [a2,b2]=P(0,-ry*.25), [a3,b3]=P(rx*.55,ry*.15), [m1,n1]=P(-rx*.3,-ry*.55), [m2,n2]=P(rx*.3,ry*.6); c.moveTo(a1,b1); c.quadraticCurveTo(m1,n1,a2,b2); c.quadraticCurveTo(m2,n2,a3,b3); }
    else { c.ellipse(x,y,rx*.62,ry*.6,r,Math.PI*1.0,Math.PI*2.2); c.moveTo(...P(rx*.62*Math.cos(Math.PI*2.2),ry*.6*Math.sin(Math.PI*2.2))); c.ellipse(x+cs*s*.12,y+sn*s*.12,rx*.32,ry*.3,r,Math.PI*.2,Math.PI*1.4); }
    c.stroke();
    c.strokeStyle=v3rgba(light,.85); c.lineWidth=.5; c.beginPath(); c.ellipse(x-sn*s*.08,y-cs*s*.12,rx*.68,ry*.58,r,Math.PI*1.2,Math.PI*1.72); c.stroke();
    c.restore(); } }
// the back layer (behind the body): long and wavy hair, the bob's back, a mullet, ponytail, braid
function hairBack3(c,hs,hairF,hairC,D,t,lean,live){ const P=HAIR_P[hs]; if(!P) return false; const sw=Math.sin(t*1.3)*.25+(live?-lean*2:0), fill=hairShade(c,hairC,D,-62,P.back), dk=D(mix(hairC,'#000000',.34));
  if(P.bw&&P.back>-55){ const bw=P.bw; c.fillStyle=fill; c.beginPath(); c.moveTo(-5.4,-62.6); c.bezierCurveTo(-8.6-bw*.3,-61,-9.2-bw*.35,-56,-8.6-bw*.3,-51);
    if(P.wave){ for(let y=-51;y<P.back;y+=2.2){ const k=Math.sin(y*1.4+t)*.7; c.lineTo(-8.6-bw*.3+k+sw*(y+51)/(P.back+51||1),y); } } else c.bezierCurveTo(-8.4-bw*.3,-48,-8.8-bw*.2+sw,P.back+3,-8.2+sw,P.back);
    for(let i=0;i<4;i++) c.lineTo(-8.2+sw+i*(bw*.6),P.back+(i%2?-.8:.3)); c.bezierCurveTo(-5+sw*.5,P.back+4,-4.4,-48,-3.4,-53); c.lineTo(-3,-60); c.closePath(); c.fill();
    c.strokeStyle=v3rgba(dk,.6); c.lineWidth=.35; for(let i=0;i<3;i++){ c.beginPath(); c.moveTo(-6-i*.8,-58); c.quadraticCurveTo(-7.6-i*.6,(P.back-58)/2,-7+sw-i*.5+i*bw*.4,P.back+.5); c.stroke(); } }
  if(P.x==='pony'){ const s2=Math.sin(t*1.6)*.12+(live?-lean*.8:0); c.save(); c.translate(-7.4,-60); c.rotate(.45+s2);  c.fillStyle=fill; c.beginPath(); c.moveTo(0,-.6); c.quadraticCurveTo(3.4,4,1.6,11); c.quadraticCurveTo(.2,13,-1.2,11.4); c.quadraticCurveTo(-1.6,5,0,-.6); c.fill(); c.fillStyle=D('#c8553a'); c.fillRect(-.9,-.4,2.2,1.1); c.restore(); }
  if(P.x==='hpony'){ const s2=Math.sin(t*1.6)*.12+(live?-lean*.8:0); c.save(); if(A3HATON){ c.translate(-7.4,-60); c.rotate(.45+s2); } else { c.translate(-4.6,-64.6); c.rotate(.5+s2); } /* under a hat a high ponytail drops to the nape, as it does under a real cap */ c.fillStyle=fill; c.beginPath(); c.moveTo(0,-.8); c.quadraticCurveTo(4.2,4.4,2.2,13.4); c.quadraticCurveTo(.4,15.6,-1.4,13.6); c.quadraticCurveTo(-2,6,0,-.8); c.fill(); c.strokeStyle=v3rgba(dk,.55); c.lineWidth=.3; c.beginPath(); c.moveTo(.4,1); c.quadraticCurveTo(2.2,6,1,12.6); c.stroke(); c.fillStyle=D('#c8553a'); c.fillRect(-1,-.6,2.4,1.2); c.restore(); }
  if(P.x==='pigs'){ const s2=Math.sin(t*1.6)*.1+(live?-lean*.6:0); for(const [px,py,far] of [[-4.4,-56,1],[-7,-55.2,0]]){ c.save(); c.translate(px,py); c.rotate(.28+s2+(far?-.14:0)); c.scale(1.15,1.1); c.fillStyle=far?dk:fill; c.beginPath(); c.moveTo(0,-.6); c.quadraticCurveTo(2.6,3.6,1.3,9.6); c.quadraticCurveTo(.1,11.2,-1.1,9.8); c.quadraticCurveTo(-1.5,4.4,0,-.6); c.fill(); c.fillStyle=D('#c8553a'); c.fillRect(-.9,-.4,2,1); c.restore(); } }
  if(P.x==='braid'){ c.fillStyle=fill; for(let i=0;i<8;i++){ const y=-55+i*2, x=-7-i*.2+(i%2?.4:-.4)+sw*i*.08; c.beginPath(); c.ellipse(x,y,1.15-i*.04,1.25,i%2?.45:-.45,0,7); c.fill(); c.strokeStyle=v3rgba(dk,.7); c.lineWidth=.25; c.stroke(); } c.fillStyle=D('#c8553a'); c.beginPath(); c.arc(-8.6+sw*.6,-39.6,.6,0,7); c.fill(); }
  return true; }
// the Natural face keeps every nose smaller and closer to the face (the Classic face keeps the old big noses)
var A3NAT=false;
{ const _n=a3Nose; a3Nose=function(c,id,sk,skD){ if(!A3NAT) return _n.apply(this,arguments); c.save(); c.translate(6.9,-55.6); c.scale(.72,.8); c.translate(-6.9,55.6); const r=_n.apply(this,arguments); c.restore(); return r; }; }
