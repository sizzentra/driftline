
// =====================================================================
// Driftline 0.3: the angler, rebuilt in the B2 style (preview only until 0.3 ships).
// Same skeleton anchors as before (head centre (0,-56), radius 7.5, feet at 0) so every
// hat (origin = head centre), beard and pair of glasses still fits exactly. Torso is a
// shaped path; shirt patterns and outfits are clipped to it, so everything follows the body.
// =====================================================================
let A3BELLY=0;
function a3TorsoPath(c,f){ c.beginPath(); const bb=A3BELLY*2.6;
  if(f){ c.moveTo(-7.2,-45.6); c.quadraticCurveTo(-7.9,-38.5,-6.3,-33.5); c.quadraticCurveTo(-8.4,-28.5,-7.7,-23.6); c.lineTo(7.7,-23.6); c.quadraticCurveTo(8.4+bb*1.6,-28.5,6.5+bb*.4,-33.5); c.quadraticCurveTo(8.8,-39,7.5,-45.6); c.quadraticCurveTo(0,-48,-7.2,-45.6); }
  else { // round 6: a real side-on torso: chest forward, a rounded upper back, a gentle inward curve at the lower back
    c.moveTo(-7.3,-45.8); c.bezierCurveTo(-9.1,-43.4,-8.9,-37.6,-7.6,-33.6); c.bezierCurveTo(-6.9,-30.6,-7.5,-26.2,-7.7,-23.6); c.lineTo(7.4,-23.6); c.bezierCurveTo(8.1+bb*2.2,-26.4,8.3+bb*1.8,-30.2,7.7+bb*.6,-33.2); c.bezierCurveTo(9,-35.8,9.3,-41.8,7.7,-45.8); c.quadraticCurveTo(0,-48.6,-7.3,-45.8); }
  c.closePath(); }
// a longer coat silhouette reaching hemY, flaring slightly
function a3CoatPath(c,f,hemY){ c.beginPath(); c.moveTo(f?-7.4:-7.9,-45.8); c.quadraticCurveTo(f?-8.2:-9.1,-36,-8.8,-26); c.lineTo(-9.8,hemY); c.quadraticCurveTo(0,hemY+1.6,9.8,hemY); c.lineTo(9+A3BELLY*1.6,-26); c.quadraticCurveTo((f?9:9.5)+A3BELLY*2.4,-34,f?7.7:8.1,-45.8); c.quadraticCurveTo(0,-48.6,f?-7.4:-7.9,-45.8); c.closePath(); }
// an outfit's own color: the player's pick, or the outfit's default when the save still holds the shared default gold
// (0.3.6: sleeves and trousers used the gold literally, so a navy captain's coat had gold sleeves)
function a3OC(lk,def){ return lk.outCol&&lk.outCol!=='#d8a020'?lk.outCol:def; }
function a3Sleeve(lk,D,shirt){ const o=lk.outfit, oc=D(lk.outCol||'#d8a020');
  switch(o){ case 'raincoat': case 'hoodie': case 'puffer': case 'sweater': case 'cardigan': case 'captain': case 'lumberjack': return o==='captain'?D(a3OC(lk,'#1a2a4a')):o==='lumberjack'?D(a3OC(lk,'#b8342a')):oc;
    case 'wetsuit': return D('#1c1c26'); case 'spacesuit': return D('#e8ecf0'); case 'tidecoat': return D('#1a3a5a'); case 'bathrobe': return D(a3OC(lk,'#f0e6f4')); case 'pajamas': return D(a3OC(lk,'#7a9ad8')); default: return shirt; } }
function a3Legs(lk,D){ const o=lk.outfit; if(o==='wetsuit') return D('#1c1c26'); if(o==='spacesuit') return D('#e8ecf0'); if(o==='overalls') return D(a3OC(lk,'#3a6f9a')); if(o==='pajamas') return D(a3OC(lk,'#7a9ad8')); return D(lk.pants); }

// ---------- 0.3 angler body: rounded, lit limbs that bend, eased poses, a rim light from the sky ----------
// eased pose state for the angler on the water (other previews draw a still pose)
const A3={lean:0,crouch:0,stance:0,tilt:0,hx:9,hy:-35,lt:-1};
const A3OFF=new WeakMap(), A3SCR=new Map();
// two-bone reach: joint between a and b with segment lengths l1, l2; pick the bend whose joint lies on the 'side' (+1 = larger y / lower, -1 = larger x / forward)
function a3IK(ax,ay,bx,by,l1,l2,side){ const dx=bx-ax, dy=by-ay, d=Math.max(.01,Math.min(Math.hypot(dx,dy),l1+l2-.02)), a=Math.atan2(dy,dx), k=Math.acos(clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1));
  const j1={x:ax+Math.cos(a+k)*l1,y:ay+Math.sin(a+k)*l1}, j2={x:ax+Math.cos(a-k)*l1,y:ay+Math.sin(a-k)*l1};
  return side>0 ? (j1.y>j2.y?j1:j2) : (j1.x>j2.x?j1:j2); }
// a tapered, rounded limb from p0 to p1 lit across its width (light from the upper front)
function a3Limb(c,p0,p1,w0,w1,col,lightA){ const dx=p1.x-p0.x, dy=p1.y-p0.y, L=Math.hypot(dx,dy)||1, nx=-dy/L, ny=dx/L;
  const lit=(nx*.55-ny*.83)>0?1:-1, mx=(p0.x+p1.x)/2, my=(p0.y+p1.y)/2, wm=(w0+w1)/4;
  const gr=c.createLinearGradient(mx-nx*wm*lit,my-ny*wm*lit,mx+nx*wm*lit,my+ny*wm*lit);
  gr.addColorStop(0,mix(col,'#0a0814',.34)); gr.addColorStop(.42,col); gr.addColorStop(.8,mix(col,'#fff2dc',.16*(lightA==null?1:lightA))); gr.addColorStop(1,mix(col,'#0a0814',.08));
  c.fillStyle=gr; c.beginPath(); c.moveTo(p0.x+nx*w0/2,p0.y+ny*w0/2); c.lineTo(p1.x+nx*w1/2,p1.y+ny*w1/2); c.lineTo(p1.x-nx*w1/2,p1.y-ny*w1/2); c.lineTo(p0.x-nx*w0/2,p0.y-ny*w0/2); c.closePath(); c.fill();
  c.beginPath(); c.arc(p0.x,p0.y,w0/2,0,7); c.fill(); c.beginPath(); c.arc(p1.x,p1.y,w1/2,0,7); c.fill();
  // 0.3.6 fabric: the weave, and a soft crease where the limb bends (elbow, knee)
  if(lightA!==0){ c.save(); c.beginPath(); c.moveTo(p0.x+nx*w0/2,p0.y+ny*w0/2); c.lineTo(p1.x+nx*w1/2,p1.y+ny*w1/2); c.lineTo(p1.x-nx*w1/2,p1.y-ny*w1/2); c.lineTo(p0.x-nx*w0/2,p0.y-ny*w0/2); c.closePath(); c.clip();
    a3Weave(c,Math.min(p0.x,p1.x)-w0,Math.min(p0.y,p1.y)-w0,Math.max(p0.x,p1.x)+w0,Math.max(p0.y,p1.y)+w0,.11);
    const ex=p1.x-dx/L*w1*.7, ey=p1.y-dy/L*w1*.7; c.strokeStyle='rgba(8,6,20,.14)'; c.lineWidth=Math.max(.3,w1*.12); c.lineCap='round'; c.beginPath(); c.moveTo(ex+nx*w1*.35,ey+ny*w1*.35); c.quadraticCurveTo(ex+dx/L*w1*.25,ey+dy/L*w1*.25,ex-nx*w1*.3,ey-ny*w1*.3); c.stroke(); c.restore(); } }
// soft volume over a clipped body part: darker back edge, lit front, a touch of light on top, shade at the bottom
function a3Vol(c,pathFn,x0,x1,y0,y1,k){ if(A3FLAT) return; k=k==null?1:k; c.save(); pathFn(); c.clip();
  const gx=c.createLinearGradient(x0,0,x1,0); gx.addColorStop(0,'rgba(8,6,20,'+(.36*k)+')'); gx.addColorStop(.32,'rgba(8,6,20,'+(.06*k)+')'); gx.addColorStop(.6,'rgba(255,240,215,0)'); gx.addColorStop(.86,'rgba(255,240,215,'+(.17*k)+')'); gx.addColorStop(1,'rgba(8,6,20,'+(.1*k)+')');
  c.fillStyle=gx; c.fillRect(x0-2,y0-2,x1-x0+4,y1-y0+4);
  const gy=c.createLinearGradient(0,y0,0,y1); gy.addColorStop(0,'rgba(255,246,230,'+(.13*k)+')'); gy.addColorStop(.22,'rgba(255,246,230,0)'); gy.addColorStop(.78,'rgba(8,6,20,0)'); gy.addColorStop(1,'rgba(8,6,20,'+(.24*k)+')');
  c.fillStyle=gy; c.fillRect(x0-2,y0-2,x1-x0+4,y1-y0+4);
  // 0.3.6 fabric: a fine weave locked to screen pixels, folds from under the arm and around the waist
  if(k>0){ a3Weave(c,x0,y0,x1,y1,.13*k); const W=x1-x0, H=y1-y0; c.lineCap='round';
    c.strokeStyle='rgba(8,6,20,'+(.16*k)+')'; c.lineWidth=Math.max(.35,W*.05); c.beginPath(); c.moveTo(x0+W*.58,y0+H*.2); c.quadraticCurveTo(x0+W*.66,y0+H*.42,x0+W*.62,y0+H*.66); c.stroke();
    c.strokeStyle='rgba(255,246,230,'+(.1*k)+')'; c.lineWidth=Math.max(.3,W*.035); c.beginPath(); c.moveTo(x0+W*.64,y0+H*.22); c.quadraticCurveTo(x0+W*.72,y0+H*.42,x0+W*.68,y0+H*.62); c.stroke(); }
  c.restore(); }
// a woven texture (twill) for clothes, sized to the screen's pixels so it stays fine at any zoom
let A3WEAVE=null; const A3WEAVE_P=new WeakMap(), A3WEAVE_M=new DOMMatrix();
function a3Weave(c,x0,y0,x1,y1,a){ if(!A3WEAVE){ const n=6, cv=document.createElement('canvas'); cv.width=cv.height=n; const x=cv.getContext('2d'); for(let i=0;i<n;i++){ x.fillStyle='rgba(0,0,0,.55)'; x.fillRect(i,(i*2)%n,1,1); x.fillStyle='rgba(255,255,255,.4)'; x.fillRect(i,(i*2+3)%n,1,1); } A3WEAVE=cv; }
  const m=c.getTransform(); let p=A3WEAVE_P.get(c); if(!p){ p=c.createPattern(A3WEAVE,"repeat"); A3WEAVE_P.set(c,p); } /* 2026-11-18: one pattern per canvas, reused (a new one about 10 times a frame caused regular hitches) */ if(p.setTransform&&m.a){ const k=1/Math.hypot(m.a,m.b); A3WEAVE_M.a=k; A3WEAVE_M.b=0; A3WEAVE_M.c=0; A3WEAVE_M.d=k; A3WEAVE_M.e=0; A3WEAVE_M.f=0; p.setTransform(A3WEAVE_M); }
  c.save(); c.globalAlpha*=a; c.fillStyle=p; c.fillRect(x0-2,y0-2,x1-x0+4,y1-y0+4); c.restore(); }

// the figure is painted into a small canvas of its own, then a rim light from the sky is laid along its back edge, then it is placed in the scene
/* the base body (director, 2026-12-01: 'have base character models, nothing equipped, and build all customization items from there'):
   look.base draws every part in one flat colour, with no per-part shading, folds, seams or weave, and drawAngler3 shades the whole figure
   in one pass instead. Only the picture pages use it for now; the game is unchanged. */
let A3FLAT=false; const A3BASE='#a9b0b8';
let A3HEAD=.9; // 0.3.6: adult proportions (was 1.1, a cartoon-sized head)
function drawAngler3(c,x,y,s,lk,o={}){
  const live=o.t!=null && c===g && !o.forceSt;
  const m=c.getTransform(), ps=Math.max(.4,Math.hypot(m.a,m.b)*s), BX=40, BT=108, BB=18, w=Math.ceil(BX*2*ps), h=Math.ceil((BT+BB)*ps);
  if(w*h>5e6){ const r=a3Body(c,x,y,s,lk,o,live); if(o.t!=null&&typeof wearFxDraw==='function') wearFxDraw(c,lk,o.t,p=>p,1); A3REEL=live&&r.reel?r.reel:null; return {x:r.hand.x,y:r.hand.y,back:r.back,reel:r.reel,fingers:()=>a3Fingers(c,r.hand,r.back,r.ra,s,r.sk,r.skD)}; }
  /* scratch canvases: the angler on the water keeps its own (its picture is reused between frames); every other picture (wardrobe,
     previews, thumbnails) shares one set per size (2026-11-20, #151: one new set of about 3 MB for every preview ran the iPhone out of memory) */
  let O=live?A3OFF.get(c):A3SCR.get(w+'x'+h); if(!O){ O={a:document.createElement('canvas'),b:document.createElement('canvas')}; if(live) A3OFF.set(c,O); else { if(A3SCR.size>=6) A3SCR.delete(A3SCR.keys().next().value); A3SCR.set(w+'x'+h,O); } }
  if(O.a.width!==w||O.a.height!==h){ O.a.width=O.b.width=w; O.a.height=O.b.height=h; }
  /* phones only (director, 2026-11-18: Android 25-38 fps at 60): the lit picture below costs two offscreen canvases and ~8 blend
     passes, which Android graphics chips pay for with a flush each. On phones it is redrawn at most every 33 ms and reused in between
     (with its hand positions, so the rod and line still attach), and at once when the fishing state, look, night or size changes. */
  const reuseMs=live?PLAT.anglerReuseMs():0, mobKey=reuseMs?[w,h,Math.round((o.night||0)*40),o.rim||'',o.glow||'',o.sit?1:0,(typeof G==='object'&&G)?G.st:''].join('|'):null, nowMs=performance.now();
  const reuse=!!(mobKey&&O.res&&O.key===mobKey&&nowMs-O.at<reuseMs);
  let res; if(reuse) res=O.res; else {
  const ax=O.a.getContext('2d'); ax.setTransform(1,0,0,1,0,0); ax.clearRect(0,0,w,h);
  res=a3Body(ax,BX*ps,BT*ps,ps,lk,o,live);
  // rim light: the silhouette minus itself shifted toward the front leaves a thin edge on the back and top
  const night=o.night||0, rim=o.rim||(night>.3?'#a9bcff':'#ffe9c8'), d=clamp(1.15*ps,1,2.4), bx=O.b.getContext('2d');
  bx.setTransform(1,0,0,1,0,0); bx.globalCompositeOperation='copy'; bx.drawImage(O.a,0,0); bx.globalCompositeOperation='source-in'; bx.fillStyle=rim; bx.fillRect(0,0,w,h);
  bx.globalCompositeOperation='destination-out'; bx.drawImage(O.a,d,d*.8); bx.globalCompositeOperation='source-over';
  ax.globalCompositeOperation='source-atop'; ax.globalAlpha=.5+night*.2; ax.drawImage(O.b,0,0);
  // and a faint second edge on the front from the light off the water
  bx.globalCompositeOperation='copy'; bx.drawImage(O.a,0,0); bx.globalCompositeOperation='source-in'; bx.fillStyle=o.glow||'#fff6e0'; bx.fillRect(0,0,w,h);
  bx.globalCompositeOperation='destination-out'; bx.drawImage(O.a,-d*.8,d*.3); bx.globalCompositeOperation='source-over';
  ax.globalAlpha=.16; ax.drawImage(O.b,0,0); ax.globalAlpha=1;
  /* the base body is drawn flat, so the whole figure is shaded here in one pass (director, 2026-12-01): a soft core shadow along the back and
     underside of the silhouette (the figure minus itself moved toward the light, in three widths), so one body reads as one solid shape */
  if(lk.base){ for(const [k,a] of [[1.4,.1],[2.6,.1],[4.2,.08]]){ bx.globalCompositeOperation='copy'; bx.drawImage(O.a,0,0); bx.globalCompositeOperation='source-in'; bx.fillStyle='#1a1428'; bx.fillRect(0,0,w,h);
      bx.globalCompositeOperation='destination-out'; bx.drawImage(O.a,d*k,-d*k*.55); bx.globalCompositeOperation='source-over'; ax.globalCompositeOperation='source-atop'; ax.globalAlpha=a*(1+night*.4); ax.drawImage(O.b,0,0); }
    ax.globalAlpha=1; ax.globalCompositeOperation='source-atop'; } /* the volume gradients below still paint only on the figure */
  // 0.3.6 realism: soft volume (light from above, shade toward the feet) and the back side a touch darker
  { const vg=ax.createLinearGradient(0,(BT-62)*ps,0,(BT+6)*ps); vg.addColorStop(0,'rgba(255,248,232,'+(.1*(1-night*.7))+')'); vg.addColorStop(.42,'rgba(0,0,0,0)'); vg.addColorStop(1,'rgba(4,8,20,'+(.2+night*.12)+')'); ax.fillStyle=vg; ax.fillRect(0,0,w,h);
    const hg=ax.createLinearGradient((BX-16)*ps,0,(BX+14)*ps,0); hg.addColorStop(0,'rgba(4,8,20,'+(.14+night*.08)+')'); hg.addColorStop(.6,'rgba(0,0,0,0)'); ax.fillStyle=hg; ax.fillRect(0,0,w,h); }
  ax.globalCompositeOperation='source-over';
  if(mobKey){ O.res=res; O.key=mobKey; O.at=nowMs; } else O.res=null; }
  if(!o.sit&&!o.noShadow){ c.save(); const sg=c.createRadialGradient(x,y+s,0,x,y+s,15*s); sg.addColorStop(0,'rgba(0,6,16,.3)'); sg.addColorStop(1,'rgba(0,6,16,0)'); c.fillStyle=sg; c.beginPath(); c.ellipse(x,y+s,15*s,3.2*s,0,0,7); c.fill(); c.restore(); }
  c.drawImage(O.a,0,0,w,h,x-BX*s,y-BT*s,w/ps*s,h/ps*s);
  // map the hand positions back into the caller's space
  const map=p=>({x:x+(p.x-BX*ps)/ps*s,y:y+(p.y-BT*ps)/ps*s});
  if(o.t!=null&&typeof wearFxDraw==='function') wearFxDraw(c,lk,o.t,map,s/ps); // living cosmetics on top (cb_wearfx06.js)
  const RL=res.reel?Object.assign(map(res.reel),{ca:res.reel.ca,r:res.reel.r/ps*s}):null; A3REEL=live?RL:null;
  return {x:map(res.hand).x,y:map(res.hand).y,back:map(res.back),reel:RL,fingers:()=>a3Fingers(c,map(res.hand),map(res.back),res.ra,s,res.sk,res.skD)}; }

// a hand (director, 2026-11-30: the hands read as floating balls): a wrist, a palm a little longer than wide pointing along the forearm with
// the fingers curled under, and a thumb on top; lit from the upper front. p = the hand centre, a = the forearm direction, k = size.
function a3Hand(c,p,a,k,sk,skD){ c.save(); c.translate(p.x,p.y); c.rotate(a); c.scale(k,k);
  const gr=c.createLinearGradient(0,-2.2,0,2.2); gr.addColorStop(0,mix(sk,'#fff4e6',.2)); gr.addColorStop(.55,sk); gr.addColorStop(1,skD); c.fillStyle=gr;
  c.beginPath(); c.moveTo(-2.6,-1.2); c.quadraticCurveTo(-1.2,-1.75,.2,-1.75); c.bezierCurveTo(1.7,-1.75,2.35,-.9,2.25,.25); c.bezierCurveTo(2.15,1.5,1.1,2,0,1.95); c.quadraticCurveTo(-1.4,1.9,-2.6,1.1); c.closePath(); c.fill();
  c.strokeStyle='rgba(70,25,15,.32)'; c.lineWidth=.22; c.beginPath(); c.moveTo(.55,.35); c.quadraticCurveTo(1.55,.55,1.85,1.25); c.moveTo(-.2,.75); c.quadraticCurveTo(.8,1.05,1.05,1.75); c.stroke();
  c.fillStyle=mix(sk,'#fff4e6',.1); c.beginPath(); c.ellipse(.75,-1.45,1.25,.62,-.35,0,7); c.fill();
  c.restore(); }
// ---------- the base body's construction (director and ChatGPT, round 2, 2026-12-01: "build the body from anatomically connected, code-generated
// shapes ... shoulders, chest/ribcage, abdomen, waist, pelvis, seat, upper arms, forearms, thighs, knees and calves"). Each part is a smooth
// outline through landmarks placed on the game's own joints (hip, knee, ankle, shoulder, elbow, wrist), so it bends the same in every pose.
// A frame along a bone a->b: U along it, F its front side (facing right); a3Pt places a point u of the way along it and v out to the front.
function a3Fr(a,b){ const dx=b.x-a.x, dy=b.y-a.y, L=Math.hypot(dx,dy)||1, ux=dx/L, uy=dy/L; return {o:a,L,ux,uy,fx:uy,fy:-ux}; }
function a3Pt(F,u,v){ return {x:F.o.x+F.ux*F.L*u+F.fx*v, y:F.o.y+F.uy*F.L*u+F.fy*v}; }
// a smooth closed outline through the points (Catmull-Rom as curves)
function a3Curve(c,P){ const n=P.length; c.moveTo(P[0].x,P[0].y); for(let i=0;i<n;i++){ const p0=P[(i-1+n)%n], p1=P[i], p2=P[(i+1)%n], p3=P[(i+2)%n];
  c.bezierCurveTo(p1.x+(p2.x-p0.x)/6,p1.y+(p2.y-p0.y)/6,p2.x-(p3.x-p1.x)/6,p2.y-(p3.y-p1.y)/6,p2.x,p2.y); } c.closePath(); }
const A3REF={"m":{"j":{"neck":[1.51,48.89],"sh":[0.59,47.22],"el":[1.07,37.15],"wr":[2.25,28.8],"hip":[0,26.41],"kn":[1.02,16.86],"an":[0.86,3.46]},"tor":[[48.07,-2.48,4.05],[47.74,-2.7,4.37],[47.42,-2.91,4.7],[47.09,-3.02,4.92],[46.76,-3.24,5.24],[46.44,-3.35,5.46],[46.11,-3.57,5.68],[45.78,-3.68,5.89],[45.46,-3.78,6],[45.13,-3.89,6.22],[44.81,-3.89,6.44],[44.48,-4,6.55],[44.15,-4.11,6.66],[43.83,-4.11,6.66],[43.5,-4.11,6.76],[43.17,-4.11,6.76],[42.85,-4.11,6.76],[42.52,-4.11,6.76],[42.2,-4.11,6.66],[41.87,-4,6.55],[41.54,-4,6.33],[41.22,-3.89,6.33],[40.89,-3.89,6.44],[40.56,-3.78,6.44],[40.24,-3.68,6.55],[39.91,-3.57,6.55],[39.59,-3.57,6.55],[39.26,-3.46,6.55],[38.93,-3.35,6.55],[38.61,-3.24,6.55],[38.28,-3.13,6.55],[37.95,-3.02,6.44],[37.63,-2.91,6.44],[37.3,-2.91,6.44],[36.98,-2.81,6.44],[36.65,-2.81,6.33],[36.32,-2.7,6.33],[36,-2.7,6.33],[35.67,-2.7,6.33],[35.34,-2.7,6.22],[35.02,-2.7,6.22],[34.69,-2.7,6.22],[34.37,-2.7,6.22],[34.04,-2.7,6.22],[33.71,-2.7,6.22],[33.39,-2.81,6.22],[33.06,-2.91,6.11],[32.73,-3.13,6],[32.41,-3.24,6],[32.08,-3.35,5.89],[31.76,-3.57,5.79],[31.43,-3.68,5.68],[31.1,-3.78,5.79],[30.78,-3.89,5.79],[30.45,-4,5.89],[30.12,-4,5.89],[29.8,-4.11,5.89],[29.47,-4.11,6],[29.15,-4.11,6],[28.82,-4.11,6],[28.49,-4.11,6],[28.17,-4,6],[27.84,-4,5.89],[27.51,-3.89,4.7],[27.19,-3.68,6],[26.86,-3.57,6],[26.54,-3.35,6],[26.21,-3.02,5.89],[25.88,-2.81,5.89],[25.56,-2.81,5.89]],"leg":[[27.84,-4,6],[27.51,-3.89,6],[27.19,-3.68,6],[26.86,-3.57,6],[26.54,-3.35,6],[26.21,-3.02,5.89],[25.88,-2.81,5.89],[25.56,-2.81,5.89],[25.23,-2.81,5.79],[24.9,-2.81,5.79],[24.58,-2.81,5.79],[24.25,-2.81,5.68],[23.93,-2.81,5.68],[23.6,-2.81,5.57],[23.27,-2.81,5.57],[22.95,-2.81,5.46],[22.62,-2.7,5.35],[22.29,-2.7,5.35],[21.97,-2.7,5.24],[21.64,-2.59,5.13],[21.32,-2.59,5.02],[20.99,-2.48,5.02],[20.66,-2.48,4.92],[20.34,-2.37,4.81],[20.01,-2.37,4.7],[19.68,-2.26,4.48],[19.36,-2.15,4.37],[19.03,-2.04,4.26],[18.71,-2.04,4.15],[18.38,-1.94,4.05],[18.05,-1.83,3.94],[17.73,-1.72,3.94],[17.4,-1.72,3.94],[17.07,-1.72,3.94],[16.75,-1.72,3.83],[16.42,-1.94,3.72],[16.1,-2.04,3.61],[15.77,-2.26,3.5],[15.44,-2.37,3.28],[15.12,-2.59,3.07],[14.79,-2.7,3.18],[14.46,-2.81,3.18],[14.14,-2.91,3.07],[13.81,-3.02,3.07],[13.49,-3.13,2.96],[13.16,-3.24,2.96],[12.83,-3.24,2.85],[12.51,-3.24,2.85],[12.18,-3.24,2.74],[11.85,-3.35,2.74],[11.53,-3.35,2.63],[11.2,-3.24,2.63],[10.88,-3.24,2.52],[10.55,-3.24,2.41],[10.22,-3.13,2.41],[9.9,-3.13,2.31],[9.57,-3.02,2.31],[9.24,-2.91,2.2],[8.92,-2.91,2.2],[8.59,-2.81,2.09],[8.27,-2.81,1.98],[7.94,-2.7,1.98],[7.61,-2.7,1.87],[7.29,-2.59,1.87],[6.96,-2.59,1.76],[6.63,-2.48,1.76],[6.31,-2.48,1.65],[5.98,-2.48,1.65],[5.66,-2.37,1.54],[5.33,-2.37,1.54],[5,-2.37,1.44],[4.68,-2.37,1.44],[4.35,-2.37,1.44],[4.02,-2.37,1],[3.7,-1.94,0.46]],"arm":[[48.39,0.13,1.33],[48.07,-0.63,2.09],[47.74,-1.17,2.63],[47.42,-1.5,2.96],[47.09,-1.72,3.18],[46.76,-1.94,3.39],[46.44,-2.15,3.5],[46.11,-2.26,3.61],[45.78,-2.37,3.83],[45.46,-2.48,3.83],[45.13,-2.48,3.83],[44.81,-2.48,3.83],[44.48,-2.48,3.83],[44.15,-2.48,3.83],[43.83,-2.48,3.83],[43.5,-2.37,3.61],[43.17,-2.26,3.5],[42.85,-2.15,3.39],[42.52,-2.15,3.28],[42.2,-2.15,3.18],[41.87,-2.15,3.18],[41.54,-2.15,3.18],[41.22,-2.15,3.18],[40.89,-2.15,3.18],[40.56,-2.15,3.18],[40.24,-2.15,3.18],[39.91,-2.15,3.18],[39.59,-2.04,3.18],[39.26,-2.04,3.07],[38.93,-1.94,2.96],[38.61,-1.94,2.96],[38.28,-1.94,2.96],[37.95,-1.83,2.74],[37.63,-1.72,2.74],[37.3,-1.72,2.63],[36.98,-1.72,2.52],[36.65,-1.72,2.63],[36.32,-1.72,2.74],[36,-1.72,2.85],[35.67,-1.72,2.96],[35.34,-1.72,3.07],[35.02,-1.61,3.18],[34.69,-1.61,3.18],[34.37,-1.5,3.18],[34.04,-1.5,3.18],[33.71,-1.39,3.18],[33.39,-1.28,3.18],[33.06,-1.17,3.18],[32.73,-1.07,3.18],[32.41,-0.96,3.18],[32.08,-0.85,3.18],[31.76,-0.63,3.18],[31.43,-0.52,3.18],[31.1,-0.41,3.18],[30.78,-0.3,3.18],[30.45,-0.2,3.18],[30.12,0.02,3.28],[29.8,0.13,3.28],[29.47,0.24,3.28],[29.15,0.35,3.39],[28.82,0.46,0.78]]},"f":{"j":{"neck":[0.59,49.41],"sh":[0.22,47.67],"el":[1.51,38.43],"wr":[2.19,30.97],"hip":[0,28.4],"kn":[0.39,16.64],"an":[-1.26,3.53]},"tor":[[48.73,-2.61,-0.83],[48.4,-2.95,2.73],[48.06,-3.06,2.95],[47.73,-3.28,3.17],[47.4,-3.5,3.5],[47.06,-3.62,3.73],[46.73,-3.73,3.95],[46.39,-3.84,4.28],[46.06,-3.84,4.62],[45.73,-3.95,4.84],[45.39,-3.95,5.17],[45.06,-4.06,5.4],[44.73,-4.06,5.62],[44.39,-4.06,5.84],[44.06,-4.06,5.95],[43.72,-3.95,5.95],[43.39,-3.95,5.95],[43.06,-3.95,5.95],[42.72,-3.84,5.95],[42.39,-3.73,5.84],[42.06,-3.73,5.62],[41.72,-3.62,5.4],[41.39,-3.5,5.06],[41.05,-3.39,4.73],[40.72,-3.28,4.73],[40.39,-3.06,4.73],[40.05,-2.95,4.73],[39.72,-2.84,4.73],[39.39,-2.73,4.73],[39.05,-2.61,4.62],[38.72,-2.61,4.62],[38.38,-2.61,4.62],[38.05,-2.61,4.51],[37.72,-2.61,4.51],[37.38,-2.73,4.51],[37.05,-2.84,4.51],[36.72,-2.95,4.51],[36.38,-3.06,4.51],[36.05,-3.17,4.51],[35.71,-3.39,4.62],[35.38,-3.62,4.62],[35.05,-3.84,4.73],[34.71,-3.95,4.73],[34.38,-4.17,4.84],[34.05,-4.39,4.84],[33.71,-4.62,4.84],[33.38,-4.73,4.95],[33.04,-4.84,5.06],[32.71,-5.06,5.17],[32.38,-5.06,5.28],[32.04,-5.17,5.4],[31.71,-5.17,5.4],[31.38,-5.28,5.51],[31.04,-5.28,5.51],[30.71,-5.28,5.51],[30.37,-5.17,5.51],[30.04,-5.06,5.62],[29.71,-5.06,4.28],[29.37,-4.95,5.62],[29.04,-4.73,5.62],[28.7,-4.51,5.62],[28.37,-4.28,5.62],[28.04,-4.06,5.51],[27.7,-3.73,5.51],[27.37,-3.73,5.51]],"leg":[[29.71,-5.06,5.62],[29.37,-4.95,5.62],[29.04,-4.73,5.62],[28.7,-4.51,5.62],[28.37,-4.28,5.62],[28.04,-4.06,5.51],[27.7,-3.73,5.51],[27.37,-3.73,5.51],[27.04,-3.73,5.4],[26.7,-3.73,5.4],[26.37,-3.73,5.28],[26.03,-3.73,5.28],[25.7,-3.73,5.17],[25.37,-3.73,5.17],[25.03,-3.73,5.06],[24.7,-3.73,4.95],[24.37,-3.62,4.84],[24.03,-3.62,4.84],[23.7,-3.62,4.73],[23.36,-3.5,4.62],[23.03,-3.5,4.62],[22.7,-3.39,4.51],[22.36,-3.39,4.39],[22.03,-3.28,4.28],[21.7,-3.28,4.17],[21.36,-3.17,4.06],[21.03,-3.06,3.95],[20.69,-3.06,3.84],[20.36,-2.95,3.73],[20.03,-2.84,3.62],[19.69,-2.84,3.5],[19.36,-2.73,3.39],[19.03,-2.61,3.28],[18.69,-2.61,3.28],[18.36,-2.5,3.28],[18.02,-2.5,3.28],[17.69,-2.61,3.17],[17.36,-2.61,3.17],[17.02,-2.84,3.06],[16.69,-2.95,2.84],[16.36,-3.06,2.73],[16.02,-3.28,2.5],[15.69,-3.39,2.5],[15.35,-3.5,2.39],[15.02,-3.62,2.39],[14.69,-3.73,2.28],[14.35,-3.84,2.28],[14.02,-3.84,2.17],[13.68,-3.95,2.17],[13.35,-3.95,2.17],[13.02,-4.06,2.06],[12.68,-4.06,2.06],[12.35,-4.06,1.95],[12.02,-4.06,1.84],[11.68,-4.06,1.84],[11.35,-3.95,1.72],[11.01,-3.95,1.72],[10.68,-3.84,1.61],[10.35,-3.84,1.61],[10.01,-3.73,1.5],[9.68,-3.73,1.5],[9.35,-3.62,1.39],[9.01,-3.62,1.39],[8.68,-3.5,1.28],[8.34,-3.5,1.28],[8.01,-3.39,1.17],[7.68,-3.39,1.17],[7.34,-3.28,1.06],[7.01,-3.28,1.06],[6.68,-3.28,0.95],[6.34,-3.17,0.95],[6.01,-3.17,0.83],[5.67,-3.17,0.83],[5.34,-3.06,0.72],[5.01,-3.06,0.72],[4.67,-3.06,0.72],[4.34,-3.06,0.72],[4.01,-3.06,0.39],[3.67,-2.61,-0.28],[3.34,-1.5,-1.39]],"arm":[[48.73,-0.72,1.17],[48.4,-1.39,1.72],[48.06,-1.72,1.95],[47.73,-1.95,2.28],[47.4,-2.17,2.39],[47.06,-2.39,2.61],[46.73,-2.39,2.73],[46.39,-2.5,2.84],[46.06,-2.61,2.84],[45.73,-2.61,2.84],[45.39,-2.61,2.84],[45.06,-2.61,2.84],[44.73,-2.5,2.84],[44.39,-2.39,2.73],[44.06,-2.39,2.61],[43.72,-2.17,2.61],[43.39,-2.17,2.5],[43.06,-2.17,2.5],[42.72,-2.17,2.5],[42.39,-2.17,2.5],[42.06,-2.17,2.5],[41.72,-2.17,2.5],[41.39,-2.06,2.5],[41.05,-2.06,2.5],[40.72,-1.95,2.39],[40.39,-1.95,2.39],[40.05,-1.84,2.39],[39.72,-1.72,2.28],[39.39,-1.72,2.17],[39.05,-1.61,2.17],[38.72,-1.5,2.17],[38.38,-1.5,2.17],[38.05,-1.5,2.17],[37.72,-1.5,2.28],[37.38,-1.5,2.39],[37.05,-1.5,2.39],[36.72,-1.5,2.61],[36.38,-1.5,2.61],[36.05,-1.5,2.61],[35.71,-1.39,2.61],[35.38,-1.28,2.61],[35.05,-1.28,2.61],[34.71,-1.17,2.61],[34.38,-1.06,2.61],[34.05,-0.95,2.73],[33.71,-0.83,2.73],[33.38,-0.61,2.73],[33.04,-0.61,2.73],[32.71,-0.39,2.84],[32.38,-0.28,2.84],[32.04,-0.17,2.84],[31.71,-0.06,2.84],[31.38,0.06,2.84],[31.04,0.17,0.61]]}};
// ---------- the base body, measured from the director's reference sheet (round 7, 2026-12-01: "create as base models, exactly 1:1"). The
// reference's flat-colour layer maps were traced row by row and its joint dots read (tools/shots/ref_tables.json); A3REF holds, per body,
// the joints [x, height] in game units (soles at 0, hip x at 0, the game's standing height) and the outline rows [height, back x, front x] of
// the torso, the leg and the arm. a3RefSegs turns the limb rows into each segment's own frame (u along its bone, back and front distance
// from it), so a segment can be drawn along its bone in any pose and still has the reference's exact shape when standing.
let A3DIAG=false, A3VPATH=false, A3VREG=null, A3SKEL=null; /* A3DIAG: the check view; A3VPATH: shapes only added to the current path (one fill per limb); A3VREG: a region override (far limbs grey); A3SKEL: the last base body's joints, for the checks */
const A3DIAGC={tor:'#0070c0',thigh:'#9b59b6',shin:'#16a6a6',uarm:'#00b050',farm:'#7ac943',far:'#8a8f98'};
function a3VFill(c,col,region,fn){ if(A3VPATH){ fn(); return; } region=A3VREG||region; c.fillStyle=A3DIAG?v3rgba(A3DIAGC[region]||'#888888',.6):col; c.beginPath(); fn(); c.fill(); }
const A3REFSEG={};
function a3RefSmooth(rows,n){ const S=rows.slice().sort((a,b)=>b[0]-a[0]); return S.map((r,i)=>{ let s1=0,s2=0,k=0; for(let q=Math.max(0,i-n);q<=Math.min(S.length-1,i+n);q++){ s1+=S[q][1]; s2+=S[q][2]; k++; } return [r[0],s1/k,s2/k]; }).filter((r,i)=>i%2===0); } /* the traced rows are a pixel staircase: averaged over neighbours */
function a3RefSegs(g){ if(A3REFSEG[g]) return A3REFSEG[g]; const R0=A3REF[g], j0=R0.j, kh=(j0.hip[1]+j0.an[1])/2+.5, j=Object.assign({},j0,{kn:[j0.hip[0]+(j0.an[0]-j0.hip[0])*(j0.hip[1]-kh)/(j0.hip[1]-j0.an[1]),kh]}), R={ /* the knee at the middle of the leg: the reference's knee dot sat high, so its own seated thigh was far longer than its standing one */tor:a3RefSmooth(R0.tor,3),leg:a3RefSmooth(R0.leg,3),arm:a3RefSmooth(R0.arm,3)};
  const seg=(rows,A,B2,lo,hi)=>{ const L=A[1]-B2[1], out=[]; for(const [u,bx,fx] of rows){ if(u<lo||u>hi) continue; const t=(A[1]-u)/L, ax=A[0]+(B2[0]-A[0])*t; out.push([t,ax-bx,fx-ax]); } return out.sort((a,b)=>a[0]-b[0]); };
  const d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
  return A3REFSEG[g]={ thigh:seg(R.leg,j.hip,j.kn,j.kn[1]-1.4,j.hip[1]-.9), shin:seg(R.leg,j.kn,j.an,j.an[1]-.2,j.kn[1]+1.4), uarm:seg(R.arm,j.sh,j.el,j.el[1]-1.2,j.sh[1]+.9), farm:seg(R.arm,j.el,j.wr,j.wr[1]-.4,j.el[1]+1.2),
    tor:R.tor.filter(r=>r[0]>=j.hip[1]-1.6), band:R.leg.filter(r=>r[0]>=j.hip[1]-3.2&&r[0]<=j.hip[1]+1.2), J:j, L:{thigh:d(j.hip,j.kn),shin:d(j.kn,j.an),uarm:d(j.sh,j.el),farm:d(j.el,j.wr)} }; }
// a segment along the bone a->b drawn from its measured rows (front side down the rows, then the back side up), closed smoothly
function a3RefLimb(c,col,region,a,b,rows){ const F=a3Fr(a,b), r0=rows[0], r1=rows[rows.length-1], cap=(r,dt)=>a3Pt(F,r[0]+dt,(r[2]-r[1])/2); /* round ends: the curve would overshoot at a square corner */
  const P=[cap(r0,-.05),...rows.map(([t,bk,fr])=>a3Pt(F,t,fr)),cap(r1,.05),...rows.slice().reverse().map(([t,bk,fr])=>a3Pt(F,t,-bk))]; a3VFill(c,col,region,()=>a3Curve(c,P));
  let e=rows[0]; for(const r of rows) if(Math.abs(r[0]-1)<Math.abs(e[0]-1)) e=r; const m=a3Pt(F,1,(e[2]-e[1])/2), rr=(e[1]+e[2])/2*.97; a3VFill(c,col,region,()=>{ c.moveTo(m.x+rr,m.y); c.arc(m.x,m.y,rr,0,7); }); return F; }
// the torso from its measured rows, in the upper body's space: Hu is the hip pivot there; the bottom closes in a rounded seat under the pivot
function a3RefTorsoPts(g,Hu,kk){ const S=a3RefSegs(g), hu=A3REF[g].j.hip[1], P=([u,x])=>({x:Hu.x+x*kk,y:Hu.y-(u-hu)}), rows=S.tor, last=rows[rows.length-1];
  return [...rows.map(r=>P([r[0],r[2]])),P([last[0]-.5,last[2]*.7+last[1]*.3]),P([last[0]-.5,last[2]*.3+last[1]*.7]),...rows.slice().reverse().map(r=>P([r[0],r[1]]))]; } /* the thighs cover the torso's lower edge */
// the check view's skeleton: bones as lines, joints as dots
function a3VBones(c,list){ c.save(); c.strokeStyle='rgba(20,20,30,.85)'; c.lineWidth=.35; c.fillStyle='#ffffff'; for(const [a,b] of list){ c.beginPath(); c.moveTo(a.x,a.y); c.lineTo(b.x,b.y); c.stroke(); }
  for(const [a,b] of list) for(const p of [a,b]){ c.beginPath(); c.arc(p.x,p.y,.55,0,7); c.fill(); c.stroke(); } c.restore(); }
// fingers wrapped over the rod, drawn after the rod so the hands hold it
function a3Fingers(c,h1,h2,ra,s,sk,skD){ c.save();
  for(const [p,k] of [[h2,.92],[h1,1]]){ c.save(); c.translate(p.x,p.y); c.rotate(ra); c.scale(s*k,s*k);
    const gr=c.createLinearGradient(0,-2.2,0,2.4); gr.addColorStop(0,mix(sk,'#fff4e6',.18)); gr.addColorStop(1,skD); c.fillStyle=gr;
    c.beginPath(); c.moveTo(-1.9,-1.5); c.quadraticCurveTo(-2.2,1.8,-.6,2.4); c.lineTo(1.4,2.4); c.quadraticCurveTo(2.4,1.6,2,-1.5); c.quadraticCurveTo(0,-2.4,-1.9,-1.5); c.fill();
    c.strokeStyle='rgba(60,20,10,.35)'; c.lineWidth=.32; c.beginPath(); c.moveTo(-.6,-1.6); c.lineTo(-.7,2.2); c.moveTo(.7,-1.7); c.lineTo(.6,2.2); c.stroke();
    if(k===1){ c.fillStyle=sk; c.beginPath(); c.ellipse(.6,-2,1.6,.85,.15,0,7); c.fill(); }
    c.restore(); }
  c.restore(); }

// an arm as ONE continuous shape (director, 2026-11-30: the arm read as capsules joined at the elbow with a ball for a shoulder): a rounded
// shoulder at a, a smooth bend through the elbow b, a rounded end at the wrist e, widths w0 > w1 > w2; lit across like the limbs; the
// sleeve's fabric layers and a cuff band are clipped inside it.
function a3Arm(c,a,b,e,w0,w1,w2,col,lightA,fabs,cuff,seam){
  const nrm=(p,q)=>{ const dx=q.x-p.x, dy=q.y-p.y, L=Math.hypot(dx,dy)||1; return {x:-dy/L,y:dx/L,ux:dx/L,uy:dy/L}; };
  const n0=nrm(a,b), n2=nrm(b,e), nb=(()=>{ const x=n0.x+n2.x, y=n0.y+n2.y, L=Math.hypot(x,y)||1; return {x:x/L,y:y/L}; })();
  const P=(p,n,w,s)=>({x:p.x+n.x*w/2*s,y:p.y+n.y*w/2*s}), M=(p,q)=>({x:(p.x+q.x)/2,y:(p.y+q.y)/2});
  const L0=P(a,n0,w0,1), R0=P(a,n0,w0,-1), L1=P(b,nb,w1,1), R1=P(b,nb,w1,-1), L2=P(e,n2,w2,1), R2=P(e,n2,w2,-1);
  const path=()=>{ c.beginPath(); c.moveTo(L0.x,L0.y); const m1=M(L0,L1), m2=M(L1,L2); c.lineTo(m1.x,m1.y); c.quadraticCurveTo(L1.x,L1.y,m2.x,m2.y); c.lineTo(L2.x,L2.y);
    c.quadraticCurveTo(e.x+n2.ux*w2*.75,e.y+n2.uy*w2*.75,R2.x,R2.y); const r2=M(R2,R1), r1=M(R1,R0); c.lineTo(r2.x,r2.y); c.quadraticCurveTo(R1.x,R1.y,r1.x,r1.y); c.lineTo(R0.x,R0.y);
    c.quadraticCurveTo(a.x-n0.ux*w0*.7,a.y-n0.uy*w0*.7,L0.x,L0.y); c.closePath(); };
  const lit=(nb.x*.55-nb.y*.83)>0?1:-1, wm=w1/2, gr=c.createLinearGradient(b.x-nb.x*wm*lit,b.y-nb.y*wm*lit,b.x+nb.x*wm*lit,b.y+nb.y*wm*lit);
  gr.addColorStop(0,mix(col,'#0a0814',.34)); gr.addColorStop(.42,col); gr.addColorStop(.8,mix(col,'#fff2dc',.16*(lightA==null?1:lightA))); gr.addColorStop(1,mix(col,'#0a0814',.08));
  c.fillStyle=gr; path(); c.fill();
  c.save(); path(); c.clip(); const x0=Math.min(a.x,b.x,e.x)-w0, y0=Math.min(a.y,b.y,e.y)-w0, x1=Math.max(a.x,b.x,e.x)+w0, y1=Math.max(a.y,b.y,e.y)+w0;
  if(lightA!==0) a3Weave(c,x0,y0,x1,y1,.11);
  for(const sf of fabs||[]){ a3LimbFab(c,a,b,w0,w1,sf); a3LimbFab(c,b,e,w1,w2,sf); }
  if(seam){ const sx=a.x+n0.ux*1.5, sy=a.y+n0.uy*1.5; c.strokeStyle=seam; c.lineWidth=.22; c.beginPath(); c.moveTo(sx+n0.x*w0*.6,sy+n0.y*w0*.6); c.quadraticCurveTo(sx+n0.ux*.7,sy+n0.uy*.7,sx-n0.x*w0*.6,sy-n0.y*w0*.6); c.stroke(); }
  if(cuff){ const cx=e.x-n2.ux*2.6, cy=e.y-n2.uy*2.6; c.strokeStyle=cuff; c.lineWidth=.9; c.beginPath(); c.moveTo(cx+n2.x*w2,cy+n2.y*w2); c.lineTo(cx-n2.x*w2,cy-n2.y*w2); c.stroke(); }
  /* a soft fold on the inside of the elbow, only when it bends */ const bend=Math.abs(n0.x*n2.y-n0.y*n2.x); if(bend>.08){ c.strokeStyle='rgba(8,6,20,.14)'; c.lineWidth=Math.max(.3,w1*.1); c.lineCap='round'; c.beginPath(); c.moveTo(b.x-nb.x*w1*.15,b.y-nb.y*w1*.15); c.quadraticCurveTo(b.x+n2.ux*w1*.3,b.y+n2.uy*w1*.3,b.x+nb.x*w1*.35,b.y+nb.y*w1*.35); c.stroke(); }
  c.restore(); }
var A3FXP={}, A3REEL=null; /* A3REEL: where the live angler's reel and crank are this frame, for v3Rod */ // where the hat, chest and neck are this frame (read by cb_wearfx06.js)
function a3Body(c,x,y,s,lk,o,live){ A3FXP={}; A3FLAT=!!lk.base; A3HEAD=A3FLAT?.86:.9; if(A3FLAT) lk=Object.assign({},lk,{mannequin:true,outfit:'none',pat:'none',tone:'none',outFab:'none',shoes:'barefoot',shirt:SKINS[lk.skin]||SKINS[1],pants:SKINS[lk.skin]||SKINS[1]}) /* the base body is all skin, the same colour as the face, hands and feet (director, 2026-12-01: no traces of clothing) */; try{ return a3BodyIn(c,x,y,s,lk,o,live); } finally{ A3FLAT=false; A3HEAD=.9; } }
function a3BodyIn(c,x,y,s,lk,o,live){
  const night=o.night||0, D=cl=>night?mix(cl,'#0a1018',night*.45):cl, t=o.t||0, f=lk.g==='f';
  const skin=SKINS[lk.skin]||SKINS[1], sk=D(skin), skD=D(mix(skin,'#5a2a1a',.24)), hairC=HAIRS[lk.hair]||HAIRS[1], hair=D(hairC), shirt=D(lk.shirt);
  const hs = !lk.hairStyle||lk.hairStyle==='auto' ? (f?'long':'short') : lk.hairStyle;
  const st=o.forceSt||(live?G.st:'idle');
  const mood = !live&&!o.forceSt ? 'calm' : st==='bite' ? 'surprised' : st==='reeling' ? 'focus' : (st==='landing'||(live&&G.lastCatchT&&performance.now()-G.lastCatchT<1800)) ? 'happy' : 'calm';
  const br=Math.sin(t*2.1)*.35, blink=((t+.7)%3.9)<.12;
  // ---- pose targets, eased on the water so states flow into each other
  const pw=st==='charging'?(o.pow!=null?o.pow:(G.power||0)):0, ten=o.ten!=null?o.ten:live?clamp((G.ten||0)/100,0,1):0;
  let lean = st==='charging'?-.15*pw : st==='flying'?.09 : st==='reeling'?-.06-ten*.07+(live&&G.run?Math.sin(t*11)*.015:0) : st==='landing'?-.05 : st==='bite'?.03 : 0;
  let crouch = st==='charging'?2.8*pw : st==='reeling'?1.1+ten*1.5 : st==='bite'?.9 : st==='landing'?.7 : st==='flying'?.3 : 0;
  let stance = st==='reeling'?1.5 : st==='charging'?1*pw : st==='flying'?.8 : 0;
  let tilt = st==='waiting'?.07 : st==='bite'?-.04 : st==='flying'?-.07 : st==='reeling'?.04 : 0;
  if(st==='idle'||st==='waiting'){ lean+=Math.sin(t*.7)*.012; tilt+=Math.sin(t*.45+1)*.03; crouch+=Math.max(0,Math.sin(t*.7))*.06; }
  if(o.sit){ lean=-.07+Math.sin(t*.5)*.012; crouch=0; stance=0; tilt=.07+Math.sin(t*.4)*.035; }
  let hx=o.hx==null?9:o.hx, hy=o.hy==null?-35:o.hy;
  if(live){ const dt=A3.lt<0?1:clamp(t-A3.lt,0,.1); A3.lt=t; const e=1-Math.exp(-dt*9), eh=1-Math.exp(-dt*24);
    A3.lean+=(lean-A3.lean)*e; A3.crouch+=(crouch-A3.crouch)*e; A3.stance+=(stance-A3.stance)*e; A3.tilt+=(tilt-A3.tilt)*e; A3.hx+=(hx-A3.hx)*eh; A3.hy+=(hy-A3.hy)*eh;
    lean=A3.lean; crouch=A3.crouch; stance=A3.stance; tilt=A3.tilt; hx=A3.hx; hy=A3.hy; }
  const HB=A3FLAT?A3REF[f?"f":"m"].j.hip[1]:28, LS=(HB-4.88)/2, TK=(47.3-HB)/19.3, AL=A3FLAT?1.1:1; /* AL: the base body's arms are 10% longer, to match its longer legs */ /* HB: hip height, LS: thigh and shin length, TK: how much the torso shortens so the shoulders stay put (base bodies, 2026-12-01: legs about 6% of the height longer) */
  const B=a3Build(lk.build,f), TD=A3FLAT?1.3:19.3*(B.tl-1); A3BELLY=B.belly; A3LW=B.lw; A3SHAPE=B.shape; /* TD: how far a longer or shorter torso lifts the shoulders, neck and head */ A3SHOE=lk.shoes||"boots"; A3SHOECOL=lk.shoeCol||null; const lift=o.sit?HB-o.sit.seat:crouch-(HB-4.9)*(B.l-1); /* the hip rises or drops by the change in leg length (2 x 11.56 from hip to ankle), not by 28: petite stood with bent knees, tall a little over-straight (base bodies, 2026-12-01) */ /* proportions (director, 2026-11-30): the hip sits at 28 (legs about 45% of the height), the torso between it and the shoulders */
  const ra=o.rodA!=null?o.rodA:-.72; // the rod's angle at the hand (screen space)
  // upper body space: crouch down, lean around the hips. Hands are given in final space so they meet the rod exactly.
  const lc=Math.cos(lean), ls=Math.sin(lean), hipY=-HB+lift;
  const toUp=(px,py)=>{ const X=px, Y=py-lift+HB; return {x:X*lc+Y*ls, y:-X*ls+Y*lc-HB}; }; // world -> leaned upper-body coordinates
  /* [10] (director): the second hand sits on the reel and turns its crank while you reel; the reel hangs just under the rod in front of
     the rod hand. Left-handed (Settings) swaps the arms: the near arm cranks and the far arm holds the rod. */
  const reeling=live&&st==='reeling'&&(G.hold||G.crank>0||G.padReel>0), ca=reeling?t*16:2.3+Math.sin(t*.6)*.08, nx=-Math.sin(ra), ny=Math.cos(ra);
  const RC={x:hx+Math.cos(ra)*2.4+nx*4.4,y:hy+Math.sin(ra)*2.4+ny*4.4}, KN={x:RC.x+Math.cos(ca)*3.3,y:RC.y+Math.sin(ca)*3.3}, lefty=S&&S.settings&&S.settings.hand==='l';
  if(o.relax&&o.hy==null){ hx=1.4; hy=-44.4-TD+18.4*B.al*AL*.975+lift; } /* relaxed arms hang at the body's own arm length (base bodies, 2026-12-01: one hand height for all bent the short arms) */
  const HW={x:hx,y:hy}, BW=o.sit?{x:hx-Math.cos(ra)*6.6,y:hy-Math.sin(ra)*6.6}:o.relax?{x:hx-1.4,y:hy+.5}:KN; /* relaxed: both hands hang at the sides */
  const HH=toUp((lefty&&!o.sit?BW:HW).x,(lefty&&!o.sit?BW:HW).y), BH=toUp((lefty&&!o.sit?HW:BW).x,(lefty&&!o.sit?HW:BW).y);
  const legC=a3Legs(lk,D), legD=D(mix(a3Legs(lk,q=>q),'#000000',.22)), sleeve=a3Sleeve(lk,D,(lk.tone==="sleeves"&&lk.shirt2)?D(lk.shirt2):shirt), sleeveFab=a3SleeveLayers(lk,D), cuffC=D(mix(lk.pants||'#3a4a6a','#000000',.25));
  c.save(); c.translate(x,y); c.scale(s,s); c.lineCap='round'; c.lineJoin='round';
  // ---- legs: hip -> knee -> ankle, knees bend forward when the hips drop; boots stay planted
  const leg=(hipX,ankX,col,back)=>{ const hp={x:hipX+Math.sin(lean)*1.2,y:hipY}, an={x:ankX,y:-5}, kn=a3IK(hp.x,hp.y,an.x,an.y,LS*B.l,LS*B.l,-1); /* standing, the leg is just short of straight: a soft knee, never a crouch (2026-11-30) */
    a3Limb(c,hp,kn,7.3*B.th,5.8*(B.th+B.ca)/2,col,back?.5:1); a3Limb(c,kn,an,5.2*(B.th+B.ca)/2,4.3*B.ca,col,back?.5:1);
    if(!back&&!lk.mannequin&&!['wetsuit','spacesuit','pajamas'].includes(lk.outfit)){ c.strokeStyle='rgba(0,0,0,.15)'; c.lineWidth=.32; c.beginPath(); c.moveTo(hp.x+.4,hp.y+2.4); c.lineTo(kn.x+.25,kn.y); c.lineTo(an.x+.1,an.y-1.4); c.stroke(); } /* the trousers' side seam */
    if(lk.outfit==='pajamas'){ c.save(); c.globalAlpha*=.55; c.strokeStyle=D('#f4f0f8'); c.lineWidth=.8; for(const q of [-1.3,1.3]){ c.beginPath(); c.moveTo(hp.x+q,hp.y); c.lineTo(kn.x+q,kn.y); c.lineTo(an.x+q*.8,an.y); c.stroke(); } c.restore(); }
    if(!A3FLAT){ c.strokeStyle='rgba(0,0,0,.16)'; c.lineWidth=.45; c.beginPath(); c.moveTo(kn.x-1.2,kn.y-1); c.quadraticCurveTo(kn.x+.4,kn.y+.6,kn.x+1.6,kn.y-.2); c.stroke(); }
    if(!A3FLAT&&lk.outfit!=='wetsuit'&&lk.outfit!=='spacesuit'&&!SHOE_TALL.has(lk.shoes||'boots')){ c.fillStyle=back?D(mix(lk.pants||'#3a4a6a','#000000',.38)):cuffC; c.beginPath(); c.ellipse(an.x,-(SHOE_TOPY[lk.shoes||"boots"]||5)-.3,2.5*B.lw,.9,0,0,7); c.fill(); }
    return an; };
  const boot=(bx,dark)=>{ const bc=D(dark?'#24180f':'#33241a'), gr=c.createLinearGradient(0,-5.4,0,0); gr.addColorStop(0,mix(bc,'#fff0dc',.14)); gr.addColorStop(.6,bc); gr.addColorStop(1,mix(bc,'#000000',.35)); c.fillStyle=gr;
    c.beginPath(); c.moveTo(bx-3,-5.4); c.quadraticCurveTo(bx+.4,-6,bx+1.8,-5.1); c.quadraticCurveTo(bx+6.4,-4,bx+6,-1.1); c.quadraticCurveTo(bx+5.8,-.2,bx+5,-.2); c.lineTo(bx-3.2,-.2); c.quadraticCurveTo(bx-3.8,-2.8,bx-3,-5.4); c.fill();
    c.fillStyle=D('#140d08'); c.beginPath(); c.moveTo(bx-3.5,-1); c.lineTo(bx+5.9,-1); c.quadraticCurveTo(bx+6.2,0,bx+5.2,.25); c.lineTo(bx-3.4,.25); c.closePath(); c.fill();
    c.fillStyle=D('#c9a070'); c.beginPath(); c.arc(bx-.2,-4.3,.38,0,7); c.arc(bx+1.3,-3.9,.38,0,7); c.fill();
    c.fillStyle='rgba(255,236,210,'+(dark?.1:.24)+')'; c.beginPath(); c.ellipse(bx+3.6,-3.3,1.6,.6,-.35,0,7); c.fill(); };
  // side view (director: "pants/legs still don't look side view"): both hips sit under the side-on body, one leg in front of the other
  const aB=(-1.3-stance)*B.l, aF=(.7+stance*.9)*B.l, /* foot spacing follows leg length, so short legs stand straight too */ shoe=lk.shoes||'boots';
  c.save(); c.translate(0,lift); c.translate(0,-HB); c.rotate(lean); c.translate(0,HB); c.translate(0,-(HB-.4)); c.scale(1,.828*B.tl*TK); c.translate(0,23.6); c.scale(SIDE_K,1); A3FXP.back=c.getTransform(); A3FXP.bw=B.w; a3Back(c,lk.back,D,lk.accCol,t,B.w,lean,st); c.restore();
  /* the left leg is the near one from this angle (director, 2026-11-18): the right leg is drawn first and darker, the left one last, in front */
  /* the base body (look.base) is drawn by its own construction (a3Base*): far arm, far leg, torso with pelvis and seat, near leg; the near arm
     comes after the head. Same joints as the game's figure, so poses work the same. */
  let baseArm=null, baseM=null; const baseFar=mix(sk,'#2a1418',.16), baseUp=()=>{ c.save(); c.translate(0,lift); c.translate(0,-HB); c.rotate(lean); c.translate(0,HB); };
  if(A3FLAT){ const g=f?'f':'m', SG=a3RefSegs(g), j=SG.J, L=SG.L, ox=Math.sin(lean)*1.2, hx0=-.3, rel=(p,o2)=>({x:o2.x+(p[0]-j.hip[0]),y:o2.y-(p[1]-j.hip[1])});
    let nH,nK,nA,fH,fK,fA;
    if(!o.sit){ nH={x:hx0+ox,y:hipY}; nA={x:hx0+(j.an[0]-j.hip[0])+(aB+1.3)*.4,y:-j.an[1]}; nK=a3IK(nH.x,nH.y,nA.x,nA.y,L.thigh,L.shin,-1); fH={x:nH.x+.9,y:hipY}; fA={x:hx0+.9+(j.an[0]-j.hip[0])+(aF-.7)*.4,y:-j.an[1]}; fK=a3IK(fH.x,fH.y,fA.x,fA.y,L.thigh,L.shin,-1); }
    else { const ta=.17, ka=o.sit.hang?Math.PI/2-.04:Math.PI/2, sw=ph=>o.sit.hang?Math.sin(t*1.25+ph)*.06:0; /* seated: the thigh about 10 degrees below level, the knee about 100 degrees; the swing turns the shin about the knee */
      nH={x:hx0,y:-o.sit.seat-1.2}; nK={x:nH.x+L.thigh*Math.cos(ta),y:nH.y+L.thigh*Math.sin(ta)}; nA={x:nK.x+L.shin*Math.cos(ka-sw(1.3)),y:nK.y+L.shin*Math.sin(ka-sw(1.3))};
      fH={x:hx0+.9,y:nH.y}; fK={x:fH.x+L.thigh*Math.cos(ta),y:fH.y+L.thigh*Math.sin(ta)+.3}; fA={x:fK.x+L.shin*Math.cos(ka-sw(0)),y:fK.y+L.shin*Math.sin(ka-sw(0))}; }
    const Hu=toUp(nH.x,nH.y), sh=rel(j.sh,Hu), shF2={x:sh.x+.3,y:sh.y+.2};
    let el,wr,el2,wr2; if(o.relax){ el=rel(j.el,Hu); wr=rel(j.wr,Hu); el2={x:el.x+.3,y:el.y+.2}; wr2={x:wr.x+.3,y:wr.y+.2}; }
    else { el=a3IK(sh.x,sh.y,HH.x,HH.y,L.uarm,L.farm,1); wr=HH; el2=a3IK(shF2.x,shF2.y,BH.x,BH.y,L.uarm,L.farm,1); wr2=BH; }
    baseArm={sh,el,wr};
    const foot=(an,back)=>{ const col=back?baseFar:sk; if(!o.sit) a3Shoe(c,shoe,an.x-.2,back,D,col,t); else { c.save(); c.translate(an.x,an.y+j.an[1]); c.rotate(o.sit.hang?.12:0); a3Shoe(c,shoe,-.2,back,D,col,t); c.restore(); } };
    A3FXP.feet={M:c.getTransform(),f:aF-.2,b:aB-.2}; baseM=c.getTransform();
    baseUp(); A3VREG='far'; a3RefLimb(c,baseFar,'uarm',shF2,el2,SG.uarm); a3RefLimb(c,baseFar,'farm',el2,wr2,SG.farm); A3VREG=null; const fd=a3Fr(el2,wr2); a3Hand(c,{x:wr2.x+fd.ux*1.6,y:wr2.y+fd.uy*1.6},Math.atan2(fd.uy,fd.ux),.95,baseFar,mix(baseFar,'#000000',.15)); c.restore();
    A3VREG='far'; a3RefLimb(c,baseFar,'thigh',fH,fK,SG.thigh); a3RefLimb(c,baseFar,'shin',fK,fA,SG.shin); A3VREG=null; foot(fA,true);
    const tp=a3RefTorsoPts(g,Hu,1); baseUp(); a3VFill(c,sk,'tor',()=>a3Curve(c,tp)); if(o.sit){ const sb=Math.min(...SG.tor.filter(r=>r[0]<j.hip[1]+3).map(r=>r[1])); a3VFill(c,sk,'tor',()=>{ const cx=Hu.x+sb*.42, cy=Hu.y+.9, rx=-sb*.62; c.moveTo(cx+rx,cy); c.ellipse(cx,cy,rx,3.1,.12,0,7); }); } if(A3DIAG) a3VBones(c,[[rel(j.neck,Hu),Hu]]); c.restore();
    a3RefLimb(c,sk,'thigh',nH,nK,SG.thigh); a3RefLimb(c,sk,'shin',nK,nA,SG.shin);
    if(!o.sit&&SG.band.length>2){ const B2=SG.band, P2=r=>(x)=>({x:nH.x+x,y:nH.y-(r[0]-j.hip[1])}); a3VFill(c,sk,'thigh',()=>{ const Q=[...B2.map(r=>P2(r)(r[2])),...B2.slice().reverse().map(r=>P2(r)(r[1]))]; c.moveTo(Q[0].x,Q[0].y); for(const q of Q) c.lineTo(q.x,q.y); c.closePath(); }); /* straight joins: a curve would overshoot at the band's square ends */ } /* standing: the hip band traced from the reference's body-and-leg outline, so the hip has no step */ foot(nA,false); if(A3DIAG) a3VBones(c,[[nH,nK],[nK,nA]]);
    A3SKEL={H:nH,K:nK,A:nA,S:sh,E:el,W:wr}; }
  else {
  if(!o.sit){ A3FXP.feet={M:c.getTransform(),f:aF-.2,b:aB-.2}; leg(.1*B.w,aF,legD,true); a3Shoe(c,shoe,aF-.2,true,D,sk,t);
    /* the pelvis (director, 2026-11-30: "the pelvis, hips, buttocks and thighs need to form one continuous structure"): one shape in the
       trousers' color that starts exactly where the torso's back and front end, rounds out by the body type's seat amount (sp) and tucks
       under the near thigh, which is drawn over it. It replaces the separate seat blob, which had its own curve and stuck out as a bump. */
    { const ox=Math.sin(lean)*1.2, k=B.w*SIDE_K, bb=A3BELLY*2, bx=(-6.5-A3SHAPE.se*.4)*k+ox, fx=(6.2+bb*.5)*k+ox, P=B.sp, nh=-1.1*B.w+ox, tb=3.25*B.th, y0=hipY-1.4, y1=hipY+10;
      const path=()=>{ c.beginPath(); c.moveTo(bx+.15,y0); c.bezierCurveTo(bx-P*.75,hipY+1.8,bx-P*.85,hipY+5.6,nh-tb*.84,y1); c.lineTo(nh+tb*.6,y1); c.lineTo(fx-.6-bb*.3,hipY+4); c.quadraticCurveTo(fx,hipY+1,fx-.2,y0); c.closePath(); };
      c.fillStyle=legC; path(); c.fill();
      c.save(); path(); c.clip(); const sg=c.createLinearGradient(bx-P,0,bx+4,0); sg.addColorStop(0,'rgba(0,0,0,.2)'); sg.addColorStop(1,'rgba(0,0,0,0)'); c.fillStyle=sg; c.fillRect(bx-P-1,y0,8,y1-y0); c.restore(); }
    const an=leg(-1.1*B.w,aB,legC,false); a3Shoe(c,shoe,aB-.2,false,D,sk,t);
  }
  else { // sitting: thighs forward from the hips, shins hanging over the dock edge (kicking gently) or down to the floor in front of the chair
    const hy0=-o.sit.seat, L1=11.3*B.l, L2=11.5*B.l;
    for(const [hx0,col,back,ph] of [[.9*B.w,legD,true,0],[-.7*B.w,legC,false,1.3]]){ /* side-on: the hips sit together under the body (round 6) */ const hp={x:hx0,y:hy0-1.2}, kn={x:hx0+L1,y:hy0-1.5+(back?.4:0)};
      const an=o.sit.hang?{x:kn.x+2+Math.sin(t*1.25+ph)*1.6,y:kn.y+L2}:{x:kn.x+1.2,y:-5};
      a3Limb(c,hp,kn,7.3*B.th,5.3*(B.th+B.ca)/2,col,back?.5:1); a3Limb(c,kn,an,5.2*(B.th+B.ca)/2,4.3*B.ca,col,back?.5:1);
      c.save(); c.translate(an.x,an.y+5); c.rotate(o.sit.hang?.28+Math.sin(t*1.25+ph)*.08:0); a3Shoe(c,shoe,-.2,back,D,sk,t); c.restore(); } }
  } /* (the game's legs) */
  // ---- upper body
  c.save(); c.translate(0,lift); c.translate(0,-HB); c.rotate(lean); c.translate(0,HB);
  const HD=(hairC2)=>{ const gr=c.createLinearGradient(-3,-66,4,-48); gr.addColorStop(0,D(mix(hairC2,'#ffffff',.28))); gr.addColorStop(.42,D(hairC2)); gr.addColorStop(1,D(mix(hairC2,'#000000',.34))); return gr; };
  const hairF=HD(hairC);
  // back hair (behind the upper body), follows the head tilt
  c.save(); c.translate(0,-50-TD); c.rotate(tilt); c.scale(A3HEAD,A3HEAD); c.translate(0,50); { const hId=lk.hat||'none'; if(A3_HAT_FULL.has(hId)){ c.beginPath(); c.rect(0,0,0,0); c.clip(); } else if(!A3_HAT_OPEN.has(hId)){ const cy=hatClipY(hId); c.beginPath(); c.rect(-30,cy,60,-19.9-cy); c.clip(); /* C32: the same line as the hair on the head */ } }
  if(typeof hairBack3==='function'){ const hId2=lk.hat||'none'; A3HATON=!A3_HAT_OPEN.has(hId2)&&!A3_HAT_FULL.has(hId2); hairBack3(c,hs,hairF,hairC,D,t,lean,live); A3HATON=false; } /* long, wavy, bob, mullet, ponytail and braid hair behind the body (ct_hair.js) */
  c.restore();
  // back arm: shoulder -> elbow -> hand on the grip behind the front hand
  const sv=lk.outfit==='none'?1.07:lk.outfit==='tracksuit'?.95:1, cuffC2=lk.mannequin?null:lk.outfit==='none'?D(mix(sleeve,'#000000',.22)):lk.outfit==='tracksuit'?D(mix(sleeve,'#ffffff',.25)):null, seamC=!lk.mannequin&&lk.outfit==='none'?D(mix(sleeve,'#000000',.24)):null; /* a standard shirt's sleeve is a little fuller than a fitted top's */
  const shB={x:-1.9*B.w-B.sw*1.3,y:-44.4-TD+B.sw*.15}, elB=a3IK(shB.x,shB.y,BH.x,BH.y,9.4*B.al,9*B.al,1), slD=D(mix(sleeve,'#000000',.2));
  if(!A3FLAT){ a3Arm(c,shB,elB,BH,(4.9+Math.max(0,B.sw)*.5)*B.lw*sv,4*B.lw*sv,3.3*B.lw*sv,slD,.5,sleeveFab,cuffC2,seamC); /* one continuous arm; a wide frame's far shoulder shows behind the back */
  a3Hand(c,BH,Math.atan2(BH.y-elB.y,BH.x-elB.x),.9,skD,mix(skD,"#000000",.15)); }
  // torso (or coat), pattern clipped to the body, outfit, then volume
  const coat=['raincoat','captain','tidecoat','bathrobe'].includes(lk.outfit), hem={raincoat:-16,captain:-14.5,tidecoat:-16,bathrobe:-12}[lk.outfit];
  c.save(); c.translate(0,br*.3); c.translate(0,-(HB-.4)); c.scale(1,.828*B.tl*TK); c.translate(0,23.6); c.scale(B.w*SIDE_K,1); /* side view: the body is narrower front to back than it is wide */
  if(!A3FLAT){ c.fillStyle=shirt; a3TorsoPath(c,f); c.fill(); }
  { c.save(); a3TorsoPath(c,f); c.clip(); drawTwoTone(c,lk,D,-10,-49,20,27); if(lk.pat&&lk.pat!=='none') drawPattern(c,lk.pat,shirt,-10,-49,20,27); c.restore(); }
  A3FXP.torso=c.getTransform(); // anchors for cb_wearfx06.js
  if(lk.outFab&&lk.outFab!=='none'&&outfitFabrics(lk.outfit).includes(lk.outFab)) a3FabricOutfit(c,lk,D,f,t); else drawOutfit3(c,lk,D,f,t);
  if(!lk.mannequin&&lk.outfit==='tracksuit'){ const tc=D(a3OC(lk,'#2a5ad8')); c.save(); c.lineJoin='round'; c.strokeStyle=tc; c.lineWidth=.45; a3TorsoPath(c,f); c.stroke(); c.restore(); } /* snug, but fabric: a thin layer just outside the body */
  if(!lk.mannequin&&(!lk.outfit||lk.outfit==='none')){ /* relaxed fit: the shirt's own outline sits a little outside the body, then a fold-down collar */ c.save(); c.lineJoin='round'; c.strokeStyle=shirt; c.lineWidth=.8; a3TorsoPath(c,f); c.stroke(); c.restore();
    { const ce=D(mix(lk.shirt,'#000000',.25)); c.fillStyle=shirt; c.beginPath(); c.moveTo(-3.3,-47.2); c.quadraticCurveTo(-3,-49.6,-1.6,-49.6); c.lineTo(1.6,-49); c.quadraticCurveTo(3.2,-48.4,3.6,-46.2); c.lineTo(1.9,-46.9); c.quadraticCurveTo(-.4,-47.6,-3.3,-47.2); c.closePath(); c.fill(); c.strokeStyle=ce; c.lineWidth=.22; c.stroke(); }
  }
  if(!lk.mannequin&&(!lk.outfit||lk.outfit==='none')){ /* the standard shirt is a garment, not paint (director, 2026-11-30): a little fullness where it tucks in at the belt, and a button line */
    c.save(); a3TorsoPath(c,f); c.rect(-20,-60,40,80); c.clip('evenodd'); const bg=c.createLinearGradient(0,-31.4,0,-27); bg.addColorStop(0,v3rgba(shirt,0)); bg.addColorStop(1,shirt); c.strokeStyle=bg; c.lineWidth=.8; c.beginPath(); c.rect(-1,-31.4,20,4.6); c.clip(); a3TorsoPath(c,f); c.stroke(); c.restore(); /* fullness only outside the body, fading in toward the belt, at the front where a tucked shirt gathers */
    c.save(); a3TorsoPath(c,f); c.clip(); const pl=D(mix(lk.shirt,'#000000',.2)); c.strokeStyle=pl; c.lineWidth=.24; c.beginPath(); for(let y=-45.5;y<=-26.8;y+=.9){ const X=sideFront(y,f)-1.05; y<-45.4?c.moveTo(X,y):c.lineTo(X,y); } c.stroke(); c.fillStyle=pl; for(const y of [-42.5,-37.5,-32.5]){ c.beginPath(); c.arc(sideFront(y,f)-1.6,y,.3,0,7); c.fill(); } c.restore(); }
  const bodyPath=()=>coat?a3CoatPath(c,f,hem):a3TorsoPath(c,f), out=lk.outfit;
  a3Vol(c,out==='puffer'?()=>{ c.beginPath(); c.moveTo(-5.4,-47.6); c.bezierCurveTo(-8.6,-46.8,-8.8,-40,-8.2,-34); c.bezierCurveTo(-7.8,-29,-8.4,-24,-8,-21.6); c.quadraticCurveTo(0,-20.6,8.2+A3BELLY*2,-21.6); c.bezierCurveTo(8.8+A3BELLY*2.6,-28,8.6+A3BELLY*2+(A3SHAPE.bu||0)*1.3+Math.max(0,A3SHAPE.ch)*.8,-38,4.6,-47.6); c.quadraticCurveTo(-.6,-49,-5.4,-47.6); c.closePath(); }:bodyPath,-8.4,8.6,-48,coat?hem:-22.4,1);
  // soft shadow under the chin and where the front arm crosses the chest
  if(!A3FLAT){ c.save(); bodyPath(); c.clip(); c.fillStyle='rgba(20,10,20,.22)'; c.beginPath(); c.ellipse(1.2,-46.2,4.6,2.2,0,0,7); c.fill();
  const elF0=a3IK(.6,-45.4,HH.x/(B.w*SIDE_K),HH.y,7.8,7.6,1); c.strokeStyle='rgba(10,6,20,.16)'; c.lineWidth=5.4; c.beginPath(); c.moveTo(.8,-43); c.lineTo(elF0.x+.4,elF0.y+1.4); c.stroke(); c.restore(); }
  // belt: only where the waist shows (shirt, vest, life jacket, tuxedo T-shirt); every jacket, sweater, coat or costume covers it
  if(!lk.mannequin&&['none','vest','lifejacket','tuxshirt'].includes(out||'none')){ const bg=c.createLinearGradient(0,-25.8,0,-23.2); bg.addColorStop(0,D('#5a4028')); bg.addColorStop(1,D('#2a1c10')); c.save(); a3TorsoPath(c,f); c.clip(); c.fillStyle=bg; c.beginPath(); c.moveTo(-9,-25.5); c.quadraticCurveTo(0,-26.1,9,-25.9); c.lineTo(9,-23.5); c.quadraticCurveTo(0,-23.8,-9,-23.2); c.closePath(); c.fill(); c.fillStyle=D('#3a2a1a'); c.fillRect(-3.6,-25.8,.7,2.6); c.restore();
    /* side view: the buckle sits at the front of the waist, seen almost edge-on */ const fx=sideFront(-24.6,f); c.fillStyle=D('#e2bc6a'); c.beginPath(); c.roundRect?c.roundRect(fx-1.7,-26.2,2,3.1,.5):c.rect(fx-1.7,-26.2,2,3.1); c.fill(); c.fillStyle=D('#3a2a1a'); c.fillRect(fx-1.2,-25.3,.9,1.3); c.fillStyle='rgba(255,255,230,.5)'; c.fillRect(fx-1.5,-26,1.6,.45); }
  c.restore();
  c.save(); c.translate(A3FLAT?(f?.4:1.6):0,A3FLAT?(f?-.3:-.6):-TD); /* (the base body's head sits where the reference has it) the neck and head sit on top of the torso, however long it is */
  // ---- neck and head (the head tilts on the neck: looks down at the float, up while the cast flies)
  { c.save(); c.scale(B.nk,1); const ng=c.createLinearGradient(-2.2,0,2.2,0); ng.addColorStop(0,skD); ng.addColorStop(.7,sk); ng.addColorStop(1,mix(sk,'#fff2e0',.12)); c.fillStyle=ng; c.beginPath(); c.moveTo(-2.1,-51); c.lineTo(-2.3,-45.6); c.quadraticCurveTo(0,-44.6,2.4,-45.6); c.lineTo(2.2,-51); c.closePath(); c.fill(); c.restore(); }
  c.save(); c.scale(SIDE_K,1); A3FXP.neck=c.getTransform(); A3FXP.nw=B.w; a3Neck(c,lk.neck,D,lk.accCol,t,B.w,lean); c.restore();
  const hatId=lk.hat||'none', hatFull=A3_HAT_FULL.has(hatId), hatCover=!hatFull&&!A3_HAT_OPEN.has(hatId);
  c.save(); c.translate(0,br*.2); c.translate(0,-50); c.rotate(tilt); c.scale(A3HEAD,A3HEAD); c.translate(0,50);
  const NAT=lk.face==='natural'; A3NAT=NAT; const JW=NAT?[1.3,-52.3,4.7,3.25,.16]:[2.3,-51.5,5.3,3.6,.2]; /* [59] Natural face: a rounder head with a softer jaw */
  c.fillStyle=sk; c.beginPath(); c.arc(0,-56,7.5,0,7); c.fill(); c.beginPath(); c.ellipse(JW[0],JW[1],JW[2],JW[3],JW[4],0,7); c.fill();
  // head volume: lit from the upper front, shade wrapping the back and under the jaw
  c.save(); c.beginPath(); c.arc(0,-56,7.5,0,7); c.ellipse(JW[0],JW[1],JW[2],JW[3],JW[4],0,7); c.clip();
  const hg=c.createRadialGradient(3.2,-59.4,.5,1,-56,10.2); hg.addColorStop(0,'rgba(255,246,232,'+(NAT?.2:.34)+')'); hg.addColorStop(.38,'rgba(255,246,232,0)'); hg.addColorStop(.72,'rgba(90,30,20,0)'); hg.addColorStop(1,'rgba(70,20,16,.4)'); c.fillStyle=hg; c.fillRect(-9,-65,19,18);
  c.fillStyle='rgba(110,40,28,.16)'; c.beginPath(); c.ellipse(-.6,-48.6,6,2.2,.1,0,7); c.fill(); c.restore();
  // ear
  c.fillStyle=sk; c.beginPath(); c.ellipse(-1.8,-55.4,1.8,2.3,0,0,7); c.fill(); c.fillStyle=skD; c.beginPath(); c.ellipse(-1.6,-55.3,.85,1.25,0,0,7); c.fill(); c.fillStyle='rgba(255,240,225,.3)'; c.beginPath(); c.ellipse(-2.4,-56.2,.5,.9,0,0,7); c.fill();
  // nose
  a3Nose(c,lk.nose,sk,skD);
  // blush
  if(lk.blush!=='off'){ const ba=lk.blush==='soft'?.07:.13, bg=c.createRadialGradient(3.8,-53.5,0,3.8,-53.5,2.3); bg.addColorStop(0,'rgba(214,96,86,'+ba+')'); bg.addColorStop(1,'rgba(214,96,86,0)'); c.fillStyle=bg; c.beginPath(); c.ellipse(3.8,-53.5,2.4,1.5,0,0,7); c.fill(); }
  // eyes and brows
  const ex=4.4, ey=-57, browY=mood==='surprised'?-60.6:mood==='focus'?-59.4:-60;
  if(blink && mood!=='surprised'){ c.strokeStyle=D('#1a1410'); c.lineWidth=.6; c.beginPath(); c.moveTo(ex-1.1,ey+.2); c.quadraticCurveTo(ex,ey+.7,ex+1.1,ey+.2); c.stroke(); }
  else if(mood==='happy'){ c.strokeStyle=D('#1a1410'); c.lineWidth=.65; c.beginPath(); c.arc(ex,ey+.5,1.1,Math.PI*1.1,Math.PI*1.9); c.stroke(); }
  else { const big=mood==='surprised', ec=(EYES[lk.eye]||EYES[0])[0];
    if(s<3.2){ // small (on the water): a soft dark eye tinted by the eye color, with a catchlight
      const ES=A3_EYESH[lk.eyeShape]||A3_EYESH.round, er=(big?1.15:1)*ES[0], eh=(big?1.45:1.3)*ES[1]; c.fillStyle=D(mix('#1a1410',ec,.3)); c.beginPath(); c.ellipse(ex,ey,er,eh,0,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.92)'; c.beginPath(); c.arc(ex+.36,ey-.46,.38,0,7); c.fill(); }
    else { // close up (Wardrobe, Home): white of the eye, a colored iris looking forward, pupil, catchlights and an upper lid
      const ES=A3_EYESH[lk.eyeShape]||A3_EYESH.round, rx=(big?1.35:1.22)*ES[0], ry=(big?1.25:1.02)*ES[1];
      c.save(); c.beginPath(); c.ellipse(ex,ey,rx,ry,0,0,7); c.clip();
      c.fillStyle=D('#fbf7f2'); c.fillRect(ex-2,ey-2,4,4);
      const ix=ex+.34, iy=ey+.06, ir=big?.78:.84, ig=c.createRadialGradient(ix-.15,iy-.2,.05,ix,iy,ir); ig.addColorStop(0,D(mix(ec,'#ffffff',.3))); ig.addColorStop(.7,D(ec)); ig.addColorStop(1,D(mix(ec,'#000000',.45)));
      c.fillStyle=ig; c.beginPath(); c.arc(ix,iy,ir,0,7); c.fill(); c.fillStyle=D('#100c0a'); c.beginPath(); c.arc(ix+.06,iy+.04,ir*.46,0,7); c.fill();
      c.fillStyle='rgba(60,30,20,.16)'; c.fillRect(ex-2,ey-ry,4,ry*.55); c.restore();
      c.fillStyle='rgba(255,255,255,.95)'; c.beginPath(); c.arc(ix+.28,iy-.34,.22,0,7); c.fill(); c.fillStyle='rgba(255,255,255,.5)'; c.beginPath(); c.arc(ix-.24,iy+.3,.1,0,7); c.fill();
      c.strokeStyle=D('#2a1a12'); c.lineWidth=.32; c.lineCap='round'; c.beginPath(); c.ellipse(ex,ey,rx,ry,0,Math.PI*1.08,Math.PI*1.95); c.stroke();
      c.strokeStyle=D('rgba(90,40,30,.35)'); c.lineWidth=.18; c.beginPath(); c.ellipse(ex,ey+.05,rx*.95,ry,0,Math.PI*.15,Math.PI*.85); c.stroke(); } }
  if(f && !blink){ c.strokeStyle=D('#1a1410'); c.lineWidth=.32; c.beginPath(); c.moveTo(ex+.9,ey-.85); c.quadraticCurveTo(ex+1.4,ey-1.2,ex+1.75,ey-1.15); c.moveTo(ex+.5,ey-1.05); c.quadraticCurveTo(ex+.9,ey-1.55,ex+1.3,ey-1.6); c.stroke(); }
  // mouth
  c.strokeStyle=D('#7a2e24'); c.fillStyle=D('#7a2e24'); c.lineWidth=.6;
  if(mood==='happy'){ c.beginPath(); c.moveTo(3.8,-53.2); c.quadraticCurveTo(5.6,-50.6,7,-53.1); c.closePath(); c.fill(); c.fillStyle='#ffffff'; c.fillRect(4.3,-53.2,2.2,.5); }
  else if(mood==='surprised'){ c.beginPath(); c.ellipse(5.5,-52.6,.75,.95,0,0,7); c.fill(); }
  else if(mood==='focus'){ c.beginPath(); c.moveTo(4.4,-52.7); c.lineTo(6.4,-52.9); c.stroke(); }
  else a3Mouth(c,lk.mouth,D);
  const beardOn=lk.beard&&lk.beard!=='none'&&!A3_HAT_FULL.has(lk.hat||'none'); drawFace(c,beardOn?Object.assign({},lk,{beard:'none'}):lk,D,hair); const headM=c.getTransform(); /* the beard is drawn after the front arm: the face juts out in front of the shoulder */
  if(!hatFull){ c.save(); if(hatCover){ const cy=hatClipY(hatId); c.beginPath(); c.rect(-30,cy,60,-19.9-cy); c.clip(); } A3HATON=hatCover; drawHair3(c,hs,hairF,hairC,D,t); A3HATON=false; c.restore(); }
  a3Brow(c,lk.brows,D(mix(hairC,'#000000',.15)),ex,browY+.4,mood); /* brows sit over the fringe so they always show */
  // hats sit above the eye line, so the face always reads (no hole is ever cut into a hat)
  // the hat goes on its own layer so it can be lit like the angler (light from the upper front, shade underneath), then laid on top
  { const HC=a3HatLayer(c), hx=HC.getContext('2d'); hx.setTransform(1,0,0,1,0,0); hx.clearRect(0,0,HC.width,HC.height); hx.setTransform(c.getTransform());
    hx.save(); hx.translate(0,-57.4); A3FXP.hat=hx.getTransform(); hx.lineCap='round'; hx.lineJoin='round'; drawHat(hx,lk.hat,D(lk.hatCol),t); hx.restore();
    if(hatId!=='none'){ hx.save(); hx.globalCompositeOperation='source-atop'; const g1=hx.createLinearGradient(-9,-74,9,-50); g1.addColorStop(0,'rgba(10,8,22,.34)'); g1.addColorStop(.45,'rgba(10,8,22,0)'); g1.addColorStop(.75,'rgba(255,244,226,.12)'); g1.addColorStop(1,'rgba(255,244,226,.22)'); hx.fillStyle=g1; hx.fillRect(-30,-100,60,60);
      const g2=hx.createLinearGradient(0,-60,0,-52); g2.addColorStop(0,'rgba(10,8,22,0)'); g2.addColorStop(1,'rgba(10,8,22,.28)'); hx.fillStyle=g2; hx.fillRect(-30,-60,60,10); hx.restore(); }
    if(hatId!=='none'&&typeof defineSprite==='function') defineSprite(HC,{d:Math.max(1,Math.round(s*.32)),ao:.1,dark:.3,light:.26}); /* 0.3.6: hats get real edges and texture */
    c.save(); c.setTransform(1,0,0,1,0,0); c.drawImage(HC,0,0); c.restore(); }
  c.restore();
  c.restore();
  // ---- front arm over the body: round shoulder, elbow that bends, hand on the rod
  const shF={x:-.4*B.w,y:-44.4-TD}, elF=a3IK(shF.x,shF.y,HH.x,HH.y,9.4*B.al*AL,9*B.al*AL,1);
  if(A3FLAT){ const g=f?'f':'m', SG=a3RefSegs(g), A=baseArm, armPath=()=>{ c.beginPath(); A3VPATH=true; a3RefLimb(c,null,'uarm',A.sh,A.el,SG.uarm); a3RefLimb(c,null,'farm',A.el,A.wr,SG.farm); A3VPATH=false; };
    if(!A3DIAG){ c.save(); c.globalCompositeOperation='source-atop'; c.translate(-1.1,.6); armPath(); c.fillStyle='rgba(60,22,28,.24)'; c.fill(); c.restore(); } /* a soft shadow on the body behind the near arm, only where the body is */
    if(A3DIAG){ a3RefLimb(c,sk,'uarm',A.sh,A.el,SG.uarm); a3RefLimb(c,sk,'farm',A.el,A.wr,SG.farm); } else { armPath(); c.fillStyle=sk; c.fill(); const Fa=a3Fr(A.sh,A.wr), mx=(A.sh.x+A.wr.x)/2, my=(A.sh.y+A.wr.y)/2, g2=c.createLinearGradient(mx+Fa.fx*2.8,my+Fa.fy*2.8,mx-Fa.fx*2.8,my-Fa.fy*2.8);
      g2.addColorStop(0,'rgba(255,244,230,'+(.24*(1-night*.6))+')'); g2.addColorStop(.4,'rgba(255,244,230,0)'); g2.addColorStop(.62,'rgba(70,30,30,.07)'); g2.addColorStop(1,'rgba(70,30,30,.32)'); armPath(); c.fillStyle=g2; c.fill(); } /* shaded once across the whole arm */
    if(A3DIAG) a3VBones(c,[[A.sh,A.el],[A.el,A.wr]]); } /* the base body's near arm, from the reference's measured rows, over a soft shadow */
  else a3Arm(c,shF,elF,HH,5.3*B.lw*sv,4.3*B.lw*sv,3.5*B.lw*sv,sleeve,1,sleeveFab,cuffC2,seamC); /* one continuous arm from a rounded shoulder (2026-11-30) */ a3OverArm(c,lk,D,B,t); if(beardOn){ c.save(); c.setTransform(headM); drawFace(c,Object.assign({},lk,{glasses:'none'}),D,hair); c.restore(); }
  if(A3FLAT){ const fd=a3Fr(baseArm.el,baseArm.wr); a3Hand(c,{x:baseArm.wr.x+fd.ux*1.6,y:baseArm.wr.y+fd.uy*1.6},Math.atan2(fd.uy,fd.ux),1.05,sk,skD); } else a3Hand(c,HH,Math.atan2(HH.y-elF.y,HH.x-elF.x),1,sk,skD);
  c.restore(); c.restore();
  // hand positions in this context's pixel space, for the rod and the finger overlay
  return {hand:{x:x+HW.x*s,y:y+HW.y*s}, back:{x:x+BW.x*s,y:y+BW.y*s}, reel:o.sit?null:{x:x+RC.x*s,y:y+RC.y*s,ca,r:3.3*s}, ra, sk, skD}; }

function drawHair3(c,hs,hair,hairC,D,t){ /* every hairstyle is drawn by the parametric system in ct_hair.js, which replaces this */ }

// ---------- outfits, shaped to the body ----------
function drawOutfit3(c,lk,D,f,t){ const o=lk.outfit||'none'; if(o==='none') return; const base=lk.outCol, oc=D(base||'#d8a020');
  const dk=v=>D(mix(base||v,'#000000',.22)), lt2=v=>D(mix(base||v,'#ffffff',.3));
  const torso=()=>a3TorsoPath(c,f), clipT=fn=>{ c.save(); torso(); c.clip(); fn(); c.restore(); };
  const R=(x,y,w,h,cl)=>{ c.fillStyle=cl; c.fillRect(x,y,w,h); };
  const pocket=(x,y,w,h,cl,fl)=>{ R(x,y,w,h,cl); R(x-.2,y-.2,w+.4,1.2,fl); c.fillStyle=D('#d8c090'); c.beginPath(); c.arc(x+w/2,y+.5,.32,0,7); c.fill(); };
  switch(o){
    case 'vest': { const col=D(base||'#6a7a4a'), d2=dk('#6a7a4a'); clipT(()=>{ c.fillStyle=col; c.beginPath(); c.moveTo(-10,-50); c.lineTo(-1.4,-50); c.lineTo(-2,-22); c.lineTo(-10,-22); c.closePath(); c.moveTo(10,-50); c.lineTo(2.6,-50); c.lineTo(2.2,-22); c.lineTo(10,-22); c.closePath(); c.fill();
        pocket(-2.6,-38.5,4,4,d2,D(mix(base||'#6a7a4a','#000000',.35))); pocket(3.4,-38.5,4,4,d2,D(mix(base||'#6a7a4a','#000000',.35))); pocket(-2.6,-31,4,3.6,d2,D(mix(base||'#6a7a4a','#000000',.35))); pocket(3.4,-31,4,3.6,d2,D(mix(base||'#6a7a4a','#000000',.35)));
        c.strokeStyle=D('#e8d8a0'); c.lineWidth=.35; c.setLineDash([.8,.7]); c.beginPath(); c.moveTo(5,-45); c.lineTo(4.8,-23); c.moveTo(6.6,-45); c.lineTo(6.4,-23); c.stroke(); c.setLineDash([]); c.fillStyle=D('#c8c8d0'); c.beginPath(); c.arc(5.4,-41.2,.9,0,7); c.fill(); }); break; }
    case 'lifejacket': { const col=D(base||'#ff7a2a'); clipT(()=>{ c.fillStyle=col; c.beginPath(); c.moveTo(-10,-50); c.lineTo(-1.2,-50); c.quadraticCurveTo(-2.6,-36,-1.4,-23); c.lineTo(-10,-23); c.closePath(); c.moveTo(10,-50); c.lineTo(2.2,-50); c.quadraticCurveTo(3.6,-36,2.4,-23); c.lineTo(10,-23); c.closePath(); c.fill();
        c.strokeStyle=D(mix(base||'#ff7a2a','#000000',.25)); c.lineWidth=.5; for(const yy of [-41,-35,-29]){ c.beginPath(); c.moveTo(-9,yy); c.quadraticCurveTo(-5,yy+1,-1.8,yy); c.moveTo(2.8,yy); c.quadraticCurveTo(6,yy+1,9,yy); c.stroke(); }
        R(-10,-34.4,20,1.8,D('#262630')); R(-10,-28.6,20,1.8,D('#262630')); R(-.6,-35,2.4,3,D('#c8c8d0')); R(-.6,-29.2,2.4,3,D('#c8c8d0')); c.fillStyle='rgba(255,255,255,.75)'; R(5.6,-44,2.6,.9,c.fillStyle); }); break; }
    case 'hoodie': { const col=oc; clipT(()=>{ R(-10,-50,20,28,col); R(-4.4,-33,9,6,dk('#d8a020')); c.strokeStyle=dk('#d8a020'); c.lineWidth=.4; c.beginPath(); c.moveTo(-4.4,-27.2); c.lineTo(4.6,-27.2); c.stroke(); R(-10,-24.8,20,1.4,dk('#d8a020')); });
      c.fillStyle=col; c.beginPath(); c.ellipse(-4.6,-47.4,4.6,2.8,-.25,0,7); c.fill(); c.fillStyle=dk('#d8a020'); c.beginPath(); c.ellipse(-4,-47.2,3,1.6,-.25,0,7); c.fill();
      c.strokeStyle=D('#f4f0e8'); c.lineWidth=.5; c.beginPath(); c.moveTo(5.2,-46); c.lineTo(5.5,-39.6); c.moveTo(6.6,-46); c.lineTo(6.9,-40.4); c.stroke(); c.fillStyle=D('#f4f0e8'); c.beginPath(); c.arc(5.5,-39.4,.4,0,7); c.arc(6.9,-40.2,.4,0,7); c.fill(); break; }
    case 'raincoat': { const col=D(base||'#f2c230'); c.fillStyle=col; a3CoatPath(c,f,-16); c.fill(); c.strokeStyle=dk('#f2c230'); c.lineWidth=.55; c.beginPath(); c.moveTo(6.8,-45); c.lineTo(7.2,-16.4); c.stroke();
      for(let i=0;i<4;i++){ c.fillStyle=D('#3a3a44'); c.beginPath(); c.arc(6.1,-41.5+i*6.2,.6,0,7); c.fill(); }
      pocket(-7.6,-28,4.2,4.4,dk('#f2c230'),D(mix(base||'#f2c230','#000000',.32))); pocket(3.8,-28,4.2,4.4,dk('#f2c230'),D(mix(base||'#f2c230','#000000',.32)));
      c.fillStyle=col; c.beginPath(); c.moveTo(-6.4,-47.2); c.lineTo(.2,-42.6); c.lineTo(6.6,-47.2); c.lineTo(5.4,-49.4); c.lineTo(-5.2,-49.4); c.closePath(); c.fill(); c.strokeStyle=dk('#f2c230'); c.beginPath(); c.moveTo(-6.4,-47.2); c.lineTo(.2,-42.6); c.lineTo(6.6,-47.2); c.stroke(); break; }
    case 'overalls': { const den=D(base||'#3a6f9a'), d2=dk('#3a6f9a'); clipT(()=>{ R(-10,-26,20,4,den); c.fillStyle=den; c.beginPath(); c.moveTo(-5.2,-38); c.lineTo(5.4,-38); c.lineTo(6,-23); c.lineTo(-5.8,-23); c.closePath(); c.fill(); R(1.8,-34.6,4.4,3.6,d2);
        c.strokeStyle=D('#e8c060'); c.lineWidth=.32; c.setLineDash([.7,.6]); c.strokeRect(-2.2,-34.6,4.6,3.6); c.setLineDash([]); });
      c.strokeStyle=den; c.lineWidth=1.8; c.beginPath(); c.moveTo(-4.6,-38); c.lineTo(-5.6,-46.2); c.moveTo(4.8,-38); c.lineTo(5.2,-46.4); c.stroke(); c.fillStyle=D('#f2cf5a'); c.beginPath(); c.arc(-4.5,-38.4,.8,0,7); c.arc(4.7,-38.4,.8,0,7); c.fill(); break; }
    case 'puffer': { const col=oc, d2=dk('#d8a020'); c.fillStyle=col; c.beginPath(); c.moveTo(-9.6,-46.2); c.quadraticCurveTo(-10.6,-34,-9.6,-21.6); c.quadraticCurveTo(0,-20.4,9.8,-21.6); c.quadraticCurveTo(10.8,-34,9.8,-46.2); c.quadraticCurveTo(0,-49,-9.6,-46.2); c.fill();
      c.strokeStyle=d2; c.lineWidth=.6; for(let yy=-41.5;yy<-22;yy+=4.6){ c.beginPath(); c.moveTo(-10,yy); c.quadraticCurveTo(0,yy+1.4,10.2,yy); c.stroke(); } R(6.3,-46.6,.8,25,D('#e8e8ee')); c.fillStyle=col; c.beginPath(); c.ellipse(.4,-46.8,7.4,2.2,0,0,7); c.fill(); c.strokeStyle=d2; c.beginPath(); c.ellipse(.4,-46.8,7.4,2.2,0,0,Math.PI); c.stroke(); break; }
    case 'wetsuit': { const w=D('#1c1c26'); clipT(()=>{ R(-10,-50,20,28,w); R(-10,-41,20,1.8,oc); R(-10,-25.8,20,1.4,oc); }); c.fillStyle=oc; c.fillRect(-4.2,-12.6,8.8,1.4); /* one band across both shins: the legs overlap side-on */ R(6.2,-47,.8,9,D('#8a8a9a')); break; }
    case 'captain': { const n=D(base||'#1a2a4a'); c.fillStyle=n; a3CoatPath(c,f,-14.5); c.fill(); c.strokeStyle=D(mix(base||'#1a2a4a','#ffffff',.15)); c.lineWidth=.5; c.beginPath(); c.moveTo(5.5,-44); c.lineTo(5.6,-15); c.stroke();
      for(let i=0;i<4;i++){ c.fillStyle=D('#f2c84a'); c.beginPath(); c.arc(4.4,-41+i*5.8,.65,0,7); c.arc(6.6,-41+i*5.8,.65,0,7); c.fill(); }
      c.fillStyle=D('#f2c84a'); c.fillRect(4.6,-46.6,4.4,1.6); for(let k=0;k<4;k++) c.fillRect(5+k*1.05,-45,.5,1.8); c.fillStyle=n; c.beginPath(); c.moveTo(-6,-47.4); c.lineTo(4.6,-42.6); c.lineTo(7.4,-47.4); c.lineTo(5,-49.2); c.lineTo(-4.8,-49.2); c.closePath(); c.fill(); c.fillStyle=D('#f4f4f2'); c.beginPath(); c.moveTo(-2,-47.6); c.lineTo(0,-44); c.lineTo(2.2,-47.6); c.closePath(); c.fill(); break; }
    case 'spacesuit': { const s2=D('#e8ecf0'); clipT(()=>{ R(-10,-50,20,28,s2); R(-10,-27,20,1.8,D('#d8603a')); }); R(-4.2,-40.4,8.4,6,D('#5a6a7a')); R(-3.4,-39.4,2.2,2,D(Math.sin(t*3.2)>0?'#ff5a4a':'#7a2a24')); R(.4,-39.4,2.2,2,D(Math.sin(t*3.2)>0?'#2a6a44':'#5aff9a')); /* the chest lights blink (round 6) */ R(-3.4,-36.6,6,.8,D('#9ad8ff'));
      c.strokeStyle=D('#b8c0c8'); c.lineWidth=.4; c.beginPath(); c.moveTo(-4.4,-14); c.lineTo(4.8,-14); c.stroke(); c.fillStyle=D('#c8d0d8'); c.beginPath(); c.ellipse(0,-46.6,7,1.8,0,0,7); c.fill(); break; }
    case 'cardigan': { const col=oc; clipT(()=>{ c.fillStyle=col; c.beginPath(); c.moveTo(-10,-50); c.lineTo(-1.6,-50); c.lineTo(-.6,-22); c.lineTo(-10,-22); c.closePath(); c.moveTo(10,-50); c.lineTo(3.2,-50); c.lineTo(1.6,-22); c.lineTo(10,-22); c.closePath(); c.fill(); R(-10,-24.6,20,2.2,dk('#d8a020'));
        c.strokeStyle=dk('#d8a020'); c.lineWidth=.3; for(let xx=-9;xx<10;xx+=1.2){ c.beginPath(); c.moveTo(xx,-24.6); c.lineTo(xx,-22.4); c.stroke(); } });
      for(let i=0;i<4;i++){ c.fillStyle=D('#f4ecd8'); c.beginPath(); c.arc(6.2+i*.08,-41+i*4.8,.55,0,7); c.fill(); } pocket(3.6,-31,3.8,3.4,dk('#d8a020'),dk('#d8a020')); break; }
    case 'sweater': { const col=oc, l3=lt2('#d8a020'); clipT(()=>{ R(-10,-50,20,28,col); c.fillStyle=l3; c.beginPath(); for(let xx=-9;xx<10;xx+=3){ c.moveTo(xx,-38.4); c.lineTo(xx+1.5,-36.6); c.lineTo(xx+3,-38.4); c.lineTo(xx+1.5,-40.2); } c.fill();
        c.fillStyle=dk('#d8a020'); c.fillRect(-10,-24.9,20,2.6); c.strokeStyle=D(mix(base||'#d8a020','#000000',.32)); c.lineWidth=.3; for(let xx=-9;xx<10;xx+=1.1){ c.beginPath(); c.moveTo(xx,-24.9); c.lineTo(xx,-22.4); c.stroke(); }
        c.strokeStyle='rgba(0,0,0,.08)'; c.lineWidth=.35; for(let xx=-9;xx<10;xx+=1.6){ c.beginPath(); c.moveTo(xx,-48); c.lineTo(xx,-41); c.moveTo(xx,-35); c.lineTo(xx,-25); c.stroke(); } });
      c.fillStyle=dk('#d8a020'); c.beginPath(); c.ellipse(.6,-46.4,6.4,1.8,0,0,7); c.fill(); break; }
    case 'apron': { const col=D(base||'#e8e0d0'); c.fillStyle=col; c.beginPath(); c.moveTo(-5,-41); c.lineTo(5.6,-41); c.lineTo(6.6,-18); c.quadraticCurveTo(.6,-17,-5.6,-18); c.closePath(); c.fill();
      c.strokeStyle=col; c.lineWidth=.9; c.beginPath(); c.moveTo(-4.4,-41); c.lineTo(-2.2,-47.4); c.moveTo(5,-41); c.lineTo(3,-47.6); c.stroke(); pocket(-2.2,-33.6,5,3.8,dk('#e8e0d0'),dk('#e8e0d0')); c.strokeStyle=dk('#e8e0d0'); c.lineWidth=.5; c.beginPath(); c.moveTo(-7.6,-26.4); c.lineTo(-5.4,-26.4); c.moveTo(6.4,-26.4); c.lineTo(8.2,-26.4); c.stroke(); break; }
    case 'tidecoat': { const n=D('#1a3a5a'); c.fillStyle=n; a3CoatPath(c,f,-16); c.fill(); const glow=D('#5ad8e8'); c.strokeStyle=glow; c.lineWidth=1.1; c.beginPath(); for(let xx=-9.6;xx<=9.6;xx+=.6) c.lineTo(xx,-21.4+Math.sin(xx*.9+t*2)*1.1); c.stroke();
      c.lineWidth=.7; c.beginPath(); c.moveTo(6.6,-45.6); c.lineTo(6.9,-22.6); c.stroke(); c.save(); c.globalAlpha*=.35; c.lineWidth=2.4; c.beginPath(); for(let xx=-9.6;xx<=9.6;xx+=.6) c.lineTo(xx,-21.4+Math.sin(xx*.9+t*2)*1.1); c.stroke(); c.restore();
      c.fillStyle=n; c.beginPath(); c.moveTo(-6.2,-47.2); c.lineTo(4.6,-43); c.lineTo(7.4,-47.2); c.lineTo(5.2,-49.4); c.lineTo(-5,-49.4); c.closePath(); c.fill(); break; }
    case 'bathrobe': { const col=D(base||'#f0e6f4'), d2=dk('#f0e6f4'); c.fillStyle=col; a3CoatPath(c,f,-12); c.fill();
      c.fillStyle=d2; c.beginPath(); c.moveTo(-5.4,-47); c.quadraticCurveTo(-1,-40,1.4,-33); c.lineTo(3,-33); c.quadraticCurveTo(1.6,-41,6.4,-47); c.lineTo(3.8,-47.6); c.quadraticCurveTo(1.6,-42,1.6,-37); c.quadraticCurveTo(-1.6,-42,-2.6,-47.6); c.closePath(); c.fill();
      R(-9,-29.4,18.6,2.2,d2); c.strokeStyle=d2; c.lineWidth=1; c.beginPath(); c.moveTo(4.4,-28.4); c.lineTo(5.6,-23); c.moveTo(5,-28.4); c.lineTo(7,-24); c.stroke();
      c.fillStyle='rgba(255,255,255,.25)'; for(let i=0;i<14;i++){ c.beginPath(); c.arc(-8+((i*7)%17),-44+((i*11)%30),.5,0,7); c.fill(); } break; }
    case 'pajamas': { const col=D(base||'#7a9ad8'), l3=D('#f4f0f8'); clipT(()=>{ R(-10,-50,20,28,col); c.fillStyle=l3; for(let xx=-9;xx<10;xx+=2.4) c.fillRect(xx,-50,.9,28); });
      for(let i=0;i<4;i++){ c.fillStyle=l3; c.beginPath(); c.arc(6.1,-42+i*5,.5,0,7); c.fill(); } c.fillStyle=col; c.beginPath(); c.moveTo(-5.6,-47.2); c.lineTo(4.6,-43.4); c.lineTo(7.2,-47.2); c.lineTo(5,-48.8); c.lineTo(-4.8,-48.8); c.closePath(); c.fill(); break; }
    case 'lumberjack': { const col=D(base||'#b8342a'), d2=D('#1c1416'); clipT(()=>{ R(-10,-50,20,28,col); c.fillStyle=d2; c.globalAlpha*=.75; for(let xx=-10;xx<10;xx+=4.4) c.fillRect(xx,-50,2,28); for(let yy=-50;yy<-22;yy+=4.4) c.fillRect(-10,yy,20,2); c.globalAlpha/=.75;
        c.fillStyle=d2; for(let xx=-10;xx<10;xx+=4.4) for(let yy=-50;yy<-22;yy+=4.4) c.fillRect(xx,yy,2,2); });
      pocket(-2.6,-40,4,3.6,col,d2); pocket(3.4,-40,4,3.6,col,d2); c.strokeStyle=d2; c.lineWidth=.5; c.beginPath(); c.moveTo(6.3,-45.6); c.lineTo(6.6,-23.4); c.stroke(); c.fillStyle=col; c.beginPath(); c.moveTo(-6,-47.2); c.lineTo(4.6,-43.8); c.lineTo(7.6,-47.2); c.lineTo(5.4,-49); c.lineTo(-4.8,-49); c.closePath(); c.fill(); break; }
  }
}

// ---------- test-mode contact sheet (only with ?test): every outfit x a spread of looks ----------
if(/[?&]test\b/.test(location.search)){
  window.__anglerSheet=(opts={})=>{
    const looks=opts.looks||[{g:'m',hairStyle:'short',skin:1,hair:1},{g:'f',hairStyle:'long',skin:0,hair:3,glasses:'round'},{g:'m',hairStyle:'buzz',skin:3,hair:0,beard:'beard',glasses:'sunglasses',hat:'cap'},{g:'f',hairStyle:'ponytail',skin:2,hair:5,hat:'bucket'},{g:'m',hairStyle:'curly',skin:4,hair:0,beard:'mustache',glasses:'nerd'},{g:'f',hairStyle:'bun',skin:1,hair:2,glasses:'heart'},{g:'m',hairStyle:'spiky',skin:0,hair:4,glasses:'goggles'},{g:'m',hairStyle:'bald',skin:2,hair:4,beard:'longbeard',glasses:'monocle',hat:'straw'}];
    const outs=(opts.outfits||OUTFITS.map(o=>o[0])).slice(opts.from||0,opts.to||99), cw=opts.cell||150, ch=Math.round(cw*(opts.face?1:1.4)), sc=opts.face?cw/22:ch/82;
    const o=document.createElement('canvas'); o.width=cw*looks.length; o.height=ch*outs.length; const x=o.getContext('2d');
    outs.forEach((out,r)=>looks.forEach((lk0,cI)=>{ const lk=Object.assign({},S.look,{shirt:'#4f86c9',pants:'#3a4a6a',pat:opts.pat||'none',outfit:out,outCol:undefined,hat:'none',glasses:'none',beard:'none'},lk0);
      x.save(); x.beginPath(); x.rect(cI*cw,r*ch,cw,ch); x.clip(); x.fillStyle=(r+cI)%2?'#2e3858':'#283150'; x.fillRect(cI*cw,r*ch,cw,ch);
      drawAngler3(x,cI*cw+cw*(opts.face?.42:.42),r*ch+(opts.face?ch*.5+56*sc:ch*.94),sc,lk,{t:1.3,hx:9,hy:-35}); x.restore(); x.fillStyle='#cfd8ff'; x.font='9px system-ui'; x.fillText(out+' · '+lk0.g+' '+lk0.hairStyle,cI*cw+3,r*ch+10); }));
    window.__post(opts.save||'angler',o.toDataURL()); return outs.length; };
}
if(/[?&]test\b/.test(location.search)){
  window.__poseSheet=(opts={})=>{ const poses=[['idle',{}],['charging',{pow:.5}],['charging',{pow:1}],['flying',{}],['bite',{}],['reeling',{ten:.2}],['reeling',{ten:1}],['landing',{}]];
    const looks=opts.looks||[{g:'m',hairStyle:'short',outfit:'vest',hat:'bucket'},{g:'f',hairStyle:'long',outfit:'raincoat'},{g:'m',hairStyle:'curly',outfit:'captain',beard:'beard',glasses:'round',hat:'cap'}];
    const cw=150, ch=200, sc=ch/84, o=document.createElement('canvas'); o.width=cw*poses.length; o.height=ch*looks.length; const x=o.getContext('2d');
    looks.forEach((lk0,r)=>poses.forEach(([st,ov],cI)=>{ const lk=Object.assign({},S.look,{shirt:'#4f86c9',pants:'#3a4a6a',pat:'none',outCol:undefined,hat:'none',glasses:'none',beard:'none',outfit:'none'},lk0);
      const hx=st==='charging'?7-ov.pow*3:9, hy=st==='charging'?-38-ov.pow*3:st==='reeling'?-34:-35;
      x.save(); x.beginPath(); x.rect(cI*cw,r*ch,cw,ch); x.clip(); x.fillStyle=(r+cI)%2?'#2e3858':'#283150'; x.fillRect(cI*cw,r*ch,cw,ch);
      drawAngler3(x,cI*cw+cw*.4,r*ch+ch*.95,sc,lk,Object.assign({t:1.3,hx,hy,forceSt:st},ov));
      x.strokeStyle='#d9c7a0'; x.lineWidth=2; x.beginPath(); x.moveTo(cI*cw+cw*.4+hx*sc,r*ch+ch*.95+hy*sc); x.lineTo(cI*cw+cw*.95,r*ch+ch*.1); x.stroke(); x.restore();
      x.fillStyle='#cfd8ff'; x.font='10px system-ui'; x.fillText(st+(ov.pow!=null?' '+ov.pow:'')+(ov.ten!=null?' '+ov.ten:''),cI*cw+3,r*ch+11); }));
    window.__post(opts.save||'poses',o.toDataURL()); return 'ok'; };
}

// ---------- 0.3 rods: a tapered blank with a grip, reel, guides and a look of its own for every rod ----------
function v3Rod(c,hand,tip,mx,my,rod,night,t,reeling){ const id=rod?rod.id:'bamboo', col=rod?rod.col:'#d9c7a0', N=c2=>mix(c2,'#1a1820',night*.4), n=12, pts=[];
  for(let i=0;i<=n;i++){ const u=i/n, x=(1-u)*(1-u)*hand.x+2*u*(1-u)*mx+u*u*tip.x, y=(1-u)*(1-u)*hand.y+2*u*(1-u)*my+u*u*tip.y; pts.push([x,y]); }
  const base=id==='scrap'?'#8a5a3a':col, dark=mix(base,'#000000',.35), lite=mix(base,'#ffffff',.35);
  // the grip behind the hand (cork, or rod-specific)
  const g0=pts[0], ga=Math.atan2(pts[1][1]-g0[1],pts[1][0]-g0[0]); c.save(); c.translate(g0[0],g0[1]); c.rotate(ga);
  c.fillStyle=N(id==='golden'?'#c8961e':id==='abyssrod'?'#24102e':id==='carbon'?'#1a1a1a':'#b8875a'); c.fillRect(-9,-2.4,13,4.8); if(id!=='carbon'&&id!=='abyssrod'){ c.fillStyle=N('#8a5f3a'); for(let k=-8;k<4;k+=3) c.fillRect(k,-2.4,1,4.8); }
  c.fillStyle=N('#2a2a30'); c.fillRect(-11,-2,2.4,4); c.restore();
  // the tapered blank, segment by segment
  c.lineCap='round'; for(let i=0;i<n;i++){ const u=i/n, w=3.2-u*2.3; let cl=base;
    if(id==='bamboo'&&i%3===2) cl=dark; if(id==='fibre') cl=i%4===3?'#d8383a':base; if(id==='spine') cl=i%2?mix(base,'#ffffff',.25):base;
    if(id==='tides') cl=mix(base,'#bffcf0',.5+.5*Math.sin(t*3-i*.8)); if(id==='golden') cl=mix(base,'#fff4b0',Math.max(0,Math.sin(t*2-i*.5))*.6);
    c.strokeStyle=N(cl); c.lineWidth=Math.max(.9,w); c.beginPath(); c.moveTo(pts[i][0],pts[i][1]); c.lineTo(pts[i+1][0],pts[i+1][1]); c.stroke(); }
  // a light edge along the top of the blank
  c.strokeStyle=v3rgba(lite,id==='carbon'?.5:.35); c.lineWidth=.8; c.beginPath(); c.moveTo(pts[1][0],pts[1][1]-1); for(let i=2;i<=n-2;i++) c.lineTo(pts[i][0],pts[i][1]-1); c.stroke();
  // wraps and guides
  for(const i of [3,6,9,11]){ const [x,y]=pts[i]; c.fillStyle=N(id==='carbon'?'#d8b048':id==='fibre'?'#d8383a':mix(base,'#000000',.5)); c.fillRect(x-1.4,y-1.6,2.8,3.2); c.strokeStyle=N('#c8ccd4'); c.lineWidth=.8; c.beginPath(); c.arc(x,y+2.2,1.3,0,7); c.stroke(); }
  // signature touches
  if(id==='frostrod'){ c.fillStyle='rgba(230,248,255,.85)'; for(let i=2;i<n;i+=2){ const [x,y]=pts[i]; c.fillRect(x-.6,y-2.6,1.2,1.2); } const [x,y]=pts[n]; c.beginPath(); c.moveTo(x,y-3); c.lineTo(x+1.6,y); c.lineTo(x,y+3); c.lineTo(x-1.6,y); c.fill(); }
  if(id==='coralrod'){ c.fillStyle=N('#ffb0c0'); for(const i of [2,5,8]){ const [x,y]=pts[i]; c.beginPath(); c.arc(x+1,y-2.4,1.3,0,7); c.arc(x-1.6,y-2,1,0,7); c.fill(); } }
  if(id==='stormrod'&&Math.sin(t*1.7)>.85){ c.strokeStyle='rgba(220,235,255,.9)'; c.lineWidth=.9; c.beginPath(); c.moveTo(pts[4][0],pts[4][1]-3); c.lineTo(pts[6][0]+2,pts[6][1]-6); c.lineTo(pts[7][0],pts[7][1]-3); c.lineTo(pts[9][0]+2,pts[9][1]-6); c.stroke(); }
  if(id==='abyssrod'){ for(const i of [2,4,6,8,10]){ const [x,y]=pts[i]; v3glow(c,x,y,5,'rgba(190,120,255,.9)',.35+.25*Math.sin(t*2+i)); c.fillStyle='#e0c0ff'; c.fillRect(x-.6,y-.6,1.2,1.2); } }
  if(id==='scrap'){ c.fillStyle=N('#c8c0a0'); const [x,y]=pts[5]; c.fillRect(x-2.5,y-2.4,5,4.8); c.fillStyle=v3rgba('#a0602a',.6); for(const i of [3,7,10]){ const [x2,y2]=pts[i]; c.beginPath(); c.arc(x2,y2,1.2,0,7); c.fill(); } }
  if(id==='spine'){ c.fillStyle=N(mix(base,'#ffffff',.4)); for(let i=1;i<n;i++){ const [x,y]=pts[i]; c.beginPath(); c.moveTo(x-1,y-1.5); c.lineTo(x,y-4.2+i*.15); c.lineTo(x+1,y-1.5); c.fill(); } }
  // the reel under the grip: a spool that spins while you reel
  if(A3REEL){ const R=A3REEL, rr=Math.max(2.6,R.r*1.05); A3REEL=null; c.strokeStyle=N('#3a3a44'); c.lineWidth=1.6; c.beginPath(); c.moveTo(pts[1][0],pts[1][1]); c.lineTo(R.x,R.y); c.stroke();
    c.fillStyle=N(id==='golden'?'#e8b830':id==='carbon'?'#c8c8d0':'#8a8a96'); c.beginPath(); c.arc(R.x,R.y,rr,0,7); c.fill(); c.strokeStyle=N('#2a2a30'); c.lineWidth=.9; c.beginPath(); c.arc(R.x,R.y,rr,0,7); c.stroke();
    const kx=R.x+Math.cos(R.ca)*R.r, ky=R.y+Math.sin(R.ca)*R.r; c.lineWidth=1.1; c.beginPath(); c.moveTo(R.x,R.y); c.lineTo(kx,ky); c.stroke(); c.fillStyle=N('#2a2a30'); c.beginPath(); c.arc(kx,ky,1.2,0,7); c.fill(); }
  else { const [x,y]=pts[1], r=3.6; c.fillStyle=N('#3a3a44'); c.fillRect(x-1,y,2,3); c.fillStyle=N(id==='golden'?'#e8b830':id==='carbon'?'#c8c8d0':'#8a8a96'); c.beginPath(); c.arc(x,y+5.4,r,0,7); c.fill();
    c.strokeStyle=N('#2a2a30'); c.lineWidth=.9; c.beginPath(); c.arc(x,y+5.4,r,0,7); c.stroke(); const a=reeling?t*16:0; c.beginPath(); c.moveTo(x,y+5.4); c.lineTo(x+Math.cos(a)*r*1.5,y+5.4+Math.sin(a)*r*1.5); c.stroke(); c.fillStyle=N('#2a2a30'); c.beginPath(); c.arc(x+Math.cos(a)*r*1.5,y+5.4+Math.sin(a)*r*1.5,1.1,0,7); c.fill(); }
  c.lineCap='butt'; }
if(/[?&]test\b/.test(location.search)) window.__rodSheet=(save)=>{ const o=document.createElement('canvas'); o.width=4*220; o.height=3*150; const x=o.getContext('2d'); x.fillStyle='#4a7a90'; x.fillRect(0,0,o.width,o.height);
  RODS.forEach((r,i)=>{ const ox=(i%4)*220, oy=Math.floor(i/4)*150; x.save(); x.translate(ox,oy); x.scale(1.6,1.6); v3Rod(x,{x:20,y:70},{x:125,y:12},70,30,r,0,performance.now()/1000,i%2===0); x.restore(); x.fillStyle='#fff'; x.font='11px sans-serif'; x.fillText(r.id,ox+6,oy+144); });
  if(save) __post(save,o.toDataURL()); return RODS.length; };
// rod pictures for the Rods tab, drawn once per rod with the same code as in the game
const ROD_IMG3={};
function rodImg3(id,lvl){ if(!ROD_IMG3[id]){ const o=document.createElement('canvas'); o.width=240; o.height=80; const x=o.getContext('2d'); x.scale(2,2); v3Rod(x,{x:16,y:33},{x:114,y:6},64,22,ROD_I[id],0,0,false); ROD_IMG3[id]=o.toDataURL(); }
  return `<span style="position:relative;display:inline-block;width:120px;height:40px;flex:0 0 auto"><img src="${ROD_IMG3[id]}" width="120" height="40" alt="" style="display:block">${lvl?`<b style="position:absolute;right:0;bottom:-2px;font-size:11px;color:#ffd36a">Lv ${lvl}</b>`:''}</span>`; }
if(/[?&]test\b/.test(location.search)) window.__hatSheet=(opts={})=>{ const ids=opts.ids||HATS.map(h=>h[0]||h.id).slice(opts.from||0,opts.to||999), cols=opts.cols||10, cw=opts.cell||110, ch=cw, sc=cw/26;
  const o=document.createElement('canvas'); o.width=cols*cw; o.height=Math.ceil(ids.length/cols)*ch; const x=o.getContext('2d');
  ids.forEach((id,i)=>{ const cx=(i%cols)*cw, cy=Math.floor(i/cols)*ch; x.save(); x.beginPath(); x.rect(cx,cy,cw,ch); x.clip(); x.fillStyle=i%2?'#2e3858':'#283150'; x.fillRect(cx,cy,cw,ch);
    const lk=Object.assign({},S.look,{hat:id,outfit:'none',glasses:'none',beard:'none',g:opts.pair?(i%2?'f':'m'):(i%2?'f':'m'),hairStyle:opts.hair?opts.hair[i%opts.hair.length]:(i%2?'long':'short')}); drawAngler3(x,cx+cw*.45,cy+ch*.64+56*sc,sc,lk,{t:1.3,hx:9,hy:-35}); x.restore(); x.fillStyle="#cfd8ff"; x.font="9px system-ui"; x.fillText(id,cx+3,cy+10); });
  window.__lastSheet=o; if(!opts.nosave) window.__post(opts.save||'hats',o.toDataURL()); return ids.length; };
// hats that leave the top of the head free (hair shows fully) and helmets that hide all hair
const A3_HAT_OPEN=new Set(['none','headphones','headband','halo','flower','catears','bunnyears','antlers','tiara','crown']);
const A3_HAT_FULL=new Set(['diver','astro','fishbowl','knight','pumpkin']);
// C32 no hair through hats: under a hat the hair is cut at that hat's own lower edge where it meets the sides of the head (back x -7.8,
// front x +6.5; the nearest column inward when the hat is narrower there), never higher than the old fixed line (-63.9). A cone such as
// the party hat ends lower than a cap, so curls no longer poke up beside its band. Measured once per hat from its drawing, then cached.
const A3_HAT_CLIP=new Map();
function hatClipY(id){ let y=A3_HAT_CLIP.get(id); if(y!=null) return y; y=-63.9;
  try{ const k=6, o=document.createElement('canvas'); o.width=40*k; o.height=40*k; const x=o.getContext('2d'); x.translate(20*k,30*k); x.scale(k,k); drawHat(x,id,'#c8553a',1.3); const d=x.getImageData(0,0,o.width,o.height).data;
    const bottom=hx=>{ const px=Math.round((20+hx)*k); for(let py=o.height-1;py>=0;py--) if(d[(py*o.width+px)*4+3]>60) return py/k-30-57.4; return null; };
    const edge=(from,to)=>{ const st=from<to?.25:-.25; for(let hx=from;(st>0?hx<=to:hx>=to);hx+=st){ const b=bottom(hx); if(b!=null) return b; } return null; };
    const b1=edge(-7.8,0), b2=edge(6.5,0); if(b1!=null&&b2!=null) y=Math.max(-63.9,Math.min(b1,b2)); }catch(e){ oops('g_angler:document.createElement',e); }
  A3_HAT_CLIP.set(id,y); return y; }
const A3HAT=new WeakMap();
function a3HatLayer(c){ let H=A3HAT.get(c.canvas); if(!H){ H=document.createElement('canvas'); A3HAT.set(c.canvas,H); } if(H.width!==c.canvas.width||H.height!==c.canvas.height){ H.width=c.canvas.width; H.height=c.canvas.height; } return H; }
// test: lowest point a hat reaches over the eye (hat units, eye centre at y=+0.4, eye top at -0.95)
if(/[?&]test\b/.test(location.search)) window.__hatBottom=(id)=>{ const k=40, o=document.createElement('canvas'); o.width=40*k; o.height=40*k; const x=o.getContext('2d'); x.translate(20*k,30*k); x.scale(k,k); drawHat(x,id,'#c8553a',1.3);
  const d=x.getImageData(0,0,o.width,o.height).data; let best=-99; for(let px=Math.round((20+3.15)*k);px<=Math.round((20+5.95)*k);px++) for(let py=o.height-1;py>=0;py--){ if(d[(py*o.width+px)*4+3]>40){ best=Math.max(best,py/k-30); break; } } return +best.toFixed(2); };
if(/[?&]test\b/.test(location.search)) window.__hatBase=(id,a=-3,b=3)=>{ const k=40, o=document.createElement('canvas'); o.width=60*k; o.height=60*k; const x=o.getContext('2d'); x.translate(30*k,40*k); x.scale(k,k); drawHat(x,id,'#c8553a',1.3);
  const d=x.getImageData(0,0,o.width,o.height).data; let best=-99; for(let px=Math.round((30+a)*k);px<=Math.round((30+b)*k);px++) for(let py=o.height-1;py>=0;py--){ if(d[(py*o.width+px)*4+3]>40){ best=Math.max(best,py/k-40); break; } } return +best.toFixed(2); };
if(/[?&]test\b/.test(location.search)) window.__lookSheet=(looks,opts={})=>{ const cols=opts.cols||7, cw=opts.cell||160, ch=Math.round(cw*1.5), sc=cw/(opts.k||48); const o=document.createElement('canvas'); o.width=cols*cw; o.height=Math.ceil(looks.length/cols)*ch; const x=o.getContext('2d');
  looks.forEach((l,i)=>{ const cx=(i%cols)*cw, cy=Math.floor(i/cols)*ch; x.save(); x.beginPath(); x.rect(cx,cy,cw,ch); x.clip(); x.fillStyle=i%2?'#2e3858':'#283150'; x.fillRect(cx,cy,cw,ch); drawAngler3(x,cx+cw*(opts.ax||.48),cy+(opts.up?ch*.5+(opts.up)*sc:ch*.93),sc,Object.assign({},S.look,l),Object.assign({t:1.3},opts.o||{})); x.restore(); x.fillStyle='#cfd8ff'; x.font='10px system-ui'; x.fillText(l.label||'',cx+3,cy+11); });
  window.__post(opts.save||'looks',o.toDataURL()); return looks.length; };
