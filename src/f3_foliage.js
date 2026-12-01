
// =====================================================================
// 0.3 foliage: leafy trees, bushes, reeds, flowers and a proper weeping willow.
// Static pieces draw into the land cache; the willow draws live so its curtains sway.
// =====================================================================
// a leafy (deciduous) tree: trunk + forked limbs + a lumpy crown of leaf clusters, shaded dark-to-light toward the sun, rim lit
function v3leafTree(c,x,base,h,P,seed,o={}){ const r=v3rng(seed), leaf=o.leaf||P.leaf, dk=mix(leaf,'#000000',.42), md=mix(leaf,'#000000',.15), lt=mix(leaf,P.leafHi,.35+P.d*.1), wood=mix(P.cabin,'#000000',.25);
  const tw=h*.06, ty=base-h*.42;
  c.fillStyle=wood; c.beginPath(); c.moveTo(x-tw,base); c.quadraticCurveTo(x-tw*.5,base-h*.2,x-tw*.45,ty); c.lineTo(x+tw*.45,ty); c.quadraticCurveTo(x+tw*.5,base-h*.2,x+tw,base); c.closePath(); c.fill();
  c.strokeStyle=wood; c.lineCap='round'; c.lineWidth=Math.max(1,tw*.6); c.beginPath(); c.moveTo(x,ty+h*.05); c.lineTo(x-h*.14,ty-h*.16); c.moveTo(x,ty+h*.04); c.lineTo(x+h*.12,ty-h*.2); c.stroke(); c.lineCap='butt';
  const cx=x, cy=base-h*.66, rx=h*(o.wide||.34), ry=h*.3, blobs=[];
  for(let i=0;i<26;i++){ const a=r()*Math.PI*2, d=Math.sqrt(r()); blobs.push([cx+Math.cos(a)*rx*d, cy+Math.sin(a)*ry*d*.9, h*(.07+r()*.07)]); }
  const pass=(col,dx,dy,k,filter)=>{ c.fillStyle=col; c.beginPath(); for(const [bx,by,br] of blobs){ if(filter&&!filter(bx,by)) continue; c.moveTo(bx+dx+br*k,by+dy); c.arc(bx+dx,by+dy,br*k,0,7); } c.fill(); };
  pass(dk,0,h*.02,1.1); pass(md,h*.01,-h*.01,.95); pass(lt,h*.03,-h*.035,.62,(bx,by)=>bx>cx-rx*.3&&by<cy+ry*.2);
  if(P.d>.05||o.rim){ c.strokeStyle=v3rgba(P.rim,.25+P.d*.4); c.lineWidth=1; c.beginPath(); c.arc(cx+h*.02,cy-h*.02,Math.max(rx,ry)*.95,-Math.PI*.45,-.1); c.stroke(); } }
// a row of rounded shrubs along a shoreline
function v3bushes(c,x0,x1,base,h,P,seed,o={}){ const r=v3rng(seed), leaf=o.leaf||P.leaf, dk=mix(leaf,'#000000',.45), md=mix(leaf,'#000000',.2), lt=mix(leaf,P.leafHi,.3);
  for(const [col,lift,k] of [[dk,0,1],[md,h*.12,.8],[lt,h*.28,.45]]){ const rr=v3rng(seed); c.fillStyle=col; c.beginPath();
    for(let X=x0;X<x1;X+=h*.55){ const bh=h*(.55+rr()*.6), bx=X+rr()*h*.3; if(col===lt&&rr()<.4) continue; c.moveTo(bx+bh*.7*k,base-bh*.45-lift); c.ellipse(bx+(col===lt?h*.12:0),base-bh*.45-lift,bh*.7*k,bh*.5*k,0,0,7); } c.fill(); } }
// reed and grass tufts at the waterline
function v3reeds(c,x0,x1,base,h,col,seed,o={}){ const r=v3rng(seed); c.strokeStyle=col; c.lineCap='round'; c.lineWidth=Math.max(.8,h*.035); c.beginPath();
  for(let X=x0;X<x1;X+=h*(o.gap||.18)){ const n=2+Math.floor(r()*3); for(let k=0;k<n;k++){ const bx=X+r()*h*.2, hh=h*(.45+r()*.6), lean=(r()-.5)*h*.35; c.moveTo(bx,base); c.quadraticCurveTo(bx+lean*.3,base-hh*.6,bx+lean,base-hh); } } c.stroke();
  if(o.heads){ c.fillStyle=o.heads; const r2=v3rng(seed+3); for(let X=x0;X<x1;X+=h*.7){ if(r2()<.5) continue; const bx=X+r2()*h*.3, hh=h*(.8+r2()*.4); c.fillRect(bx-h*.03,base-hh-h*.18,h*.06,h*.2); c.strokeRect&&0; c.beginPath(); c.moveTo(bx,base); c.lineTo(bx,base-hh-h*.1); c.stroke(); } }
  c.lineCap='butt'; }
// little flowers dotted through grass
function v3flowers(c,x0,x1,y0,y1,cols,seed,n){ const r=v3rng(seed); for(let i=0;i<n;i++){ const x=x0+r()*(x1-x0), y=y0+r()*(y1-y0), s=.9+r()*1.1; c.fillStyle=cols[i%cols.length]; c.beginPath(); c.arc(x,y,s,0,7); c.fill(); c.fillStyle='rgba(255,250,220,.8)'; c.fillRect(x-.4,y-.4,.8,.8); } }

// ---------- the weeping willow (pond): an old, heavy tree; thick flared trunk, limbs that reach out before they bend down, long curtains ----------
// Overnight batch 2026-12-01 (director and ChatGPT: "a willow tree that looks enormous and graceful even when it's completely still"; the old
// one redrew about 2,500 leaf strokes in thirds, a third every frame). Now the tree is drawn ONCE per light level: a still layer (trunk, limbs,
// crown and the dark inner strands) and V3WIL_K curtain layers. Each frame only places them: every curtain sways by being bent from its top
// (a skew anchored where it hangs from its limb), the outer curtains a little after the inner ones, more in rain and storms. A new light level
// repaints one layer per frame (the old picture stays until its new one is ready), so no frame carries the whole tree.
const V3WIL_K=12; const V3WIL={c:[],t:[],k:'',geo:null}; V3NEWSCENE.push(()=>{ V3WIL.pc=null; });
function v3willowGeo(hz){ /* the shape, in scene units, the same at every light level (rebuilt only for a new size) */
  const bx=W*.902, by=hz+H*.012, th=H*.15, fork={x:bx-H*.012,y:by-th};
  // limbs: [end dx, end dy, control dx, control dy] from the fork; the left side reaches further (most of the curtain hangs on the right)
  const L=[[-.25,-.03,-.13,-.17],[-.18,-.12,-.09,-.21],[-.09,-.19,-.04,-.25],[.01,-.21,-.01,-.26],[.08,-.17,.05,-.23],[.13,-.09,.09,-.18],[-.31,.03,-.19,-.09]];
  const limbs=L.map(([ex,ey,cx,cy])=>({x0:fork.x,y0:fork.y,mx:fork.x+H*cx,my:fork.y+H*cy,x1:fork.x+H*ex,y1:fork.y+H*ey,w:H*(.016-Math.abs(ex)*.025)}));
  const r=v3rng(611), curt=[]; for(let i=0;i<V3WIL_K;i++) curt.push({strands:[],x0:1e9,x1:-1e9,y0:1e9,y1:-1e9,ax:0,ay:0,ph:r()*6.28,outer:0});
  const inner=[];
  limbs.forEach((lb,li)=>{ for(let s=.18;s<=1.02;s+=.027){ if(r()<.16) continue; /* gaps between the groups of strands */
      const m=1-s, px=m*m*lb.x0+2*m*s*lb.mx+s*s*lb.x1, py=m*m*lb.y0+2*m*s*lb.my+s*s*lb.y1, outer=Math.min(1.4,Math.abs(px-bx)/(H*.16)+(s>.75?.25:0));
      const len=Math.max(H*.04,(hz+H*(.004+r()*.02))-py)*(.62+outer*.25+r()*.18), st={px,py,len,ph:r()*6.28,lean:(px<bx?-1:1)*(.3+outer*.5),tone:outer>.75?2:outer>.35?1:0};
      if(st.tone===0&&r()<.55){ inner.push(st); continue; } /* the dark inner strands never move: they live in the still layer */
      const ci=Math.min(V3WIL_K-1,Math.floor((li*V3WIL_K/limbs.length)+(s>.6?1:0))); const C=curt[ci]; C.strands.push(st); C.outer=Math.max(C.outer,outer); } });
  for(const C of curt){ for(const st of C.strands){ C.x0=Math.min(C.x0,st.px-H*.03); C.x1=Math.max(C.x1,st.px+H*.035); C.y0=Math.min(C.y0,st.py-H*.012); C.y1=Math.max(C.y1,st.py+st.len+H*.01); } C.ax=(C.x0+C.x1)/2; C.ay=C.y0; }
  const live=curt.filter(C=>C.strands.length);
  return {bx,by,th,fork,limbs,curt:live,inner,still:{x0:fork.x-H*.36,x1:Math.min(W,bx+H*.2),y0:fork.y-H*.3,y1:hz+H*.06}}; }
function v3willowPaint(c,P,hz,G2,part){ /* part -1: the still layer; 0..: that curtain */
  const nk=(P.night||0)*.7, u=H/500, wood=mix(P.cabin,'#000000',.32), woodD=mix(wood,'#000000',.35), woodL=mix(P.cabin,P.rim,.28);
  /* its greens come from the scene's own foliage at that distance (P.back and P.front, which carry the time of day), lifted toward the leaf
     colour so a willow still reads lighter and more alive than the pines, and touched by the same haze as the bank it stands on; before, it
     was painted in the bright leaf colour and a pale lime, and glowed against everything around it in any light (director, 2026-12-01) */
  const hz0=c0=>mix(c0,P.farHaze,.1), leafD=hz0(mix(mix(P.front,'#0a120a',.2),P.back,nk*.3)), leafM=hz0(mix(P.back,P.leaf,.38*(1-nk))), leafL=hz0(mix(mix(P.back,P.leaf,.55),P.leafHi,(.12+P.d*.12)*(1-nk))), edge=hz0(mix(leafL,P.rim,.12+P.d*.15));
  const strand=(st,col,lw)=>{ c.strokeStyle=col; c.lineWidth=lw; c.beginPath(); for(let k=0;k<=1.001;k+=.055){ const y=st.py+st.len*Math.pow(k,1.18), x=st.px+st.lean*Math.sin(Math.min(1,k*2.4)*Math.PI/2)*H*.016+Math.sin(k*3.2+st.ph)*H*.0026, ll=u*(4.2-k*1.7), sd=((k*100|0)%2)?1:-1; c.moveTo(x,y); c.lineTo(x+sd*ll*.42,y+ll); } c.stroke(); };
  c.lineCap='round';
  if(part<0){ const {bx,by,th,fork,limbs,inner}=G2;
    // reflection of the trunk and crown on the pond (soft, short, broken by the surface)
    c.save(); c.globalAlpha=.16; c.fillStyle=mix(leafM,P.water||'#2a4a5a',.4); for(let i=0;i<5;i++){ c.fillRect(bx-H*(.2-i*.02),hz+H*(.008+i*.012),H*(.3-i*.045),H*.006); } c.restore();
    // roots: the trunk flares into the bank
    /* roots: a few uneven buttresses curving down into the bank, never one flat even triangle on the water (director, 2026-12-01: "the tree
       stump doesn't look right") */
    c.fillStyle=woodD; for(const [dx,len,k] of [[-1,.05,1],[-.4,.03,.8],[.5,.035,.85],[1,.045,.95]]){ const rx=bx+dx*H*.024, ex=bx+dx*H*(.024+len); c.beginPath(); c.moveTo(rx-H*.01*k,by-H*.045); c.quadraticCurveTo(rx+dx*H*.008,by-H*.012,ex,by+H*.002); c.lineTo(ex-dx*H*.012,by+H*.004); c.quadraticCurveTo(rx-dx*H*.004,by-H*.01,rx+H*.01*k,by-H*.045); c.closePath(); c.fill(); }
    // trunk: thick, leaning a little, wider toward the roots
    c.fillStyle=wood; c.beginPath(); c.moveTo(bx-H*.034,by); c.bezierCurveTo(bx-H*.02,by-th*.35,bx-H*.03,by-th*.75,fork.x-H*.022,fork.y+H*.004); c.lineTo(fork.x+H*.018,fork.y+H*.004); c.bezierCurveTo(bx+H*.016,by-th*.7,bx+H*.012,by-th*.3,bx+H*.036,by); c.closePath(); c.fill();
    c.strokeStyle=woodD; c.lineWidth=Math.max(.8,u*.9); c.beginPath(); for(const dx of [-.014,-.002,.01]){ c.moveTo(bx+H*dx,by-H*.012); c.bezierCurveTo(bx+H*(dx-.004),by-th*.4,bx+H*(dx-.008),by-th*.7,fork.x+H*dx*.6,fork.y+H*.01); } c.stroke();
    c.strokeStyle=v3rgba(P.rim,.22+P.d*.45); c.lineWidth=Math.max(1,u*1.1); c.beginPath(); c.moveTo(bx+H*.034,by); c.bezierCurveTo(bx+H*.012,by-th*.3,bx+H*.016,by-th*.7,fork.x+H*.017,fork.y+H*.006); c.stroke();
    /* the bank it grows from: a low grassy rise at the water's edge over the roots' feet, so the tree stands on ground */
    { const gc=mix(mix(P.bank||P.back,P.front,.35),P.farHaze,.08), gl=mix(gc,P.leafHi||P.leaf,.18); c.fillStyle=gc; c.beginPath(); c.moveTo(bx-H*.1,by+H*.006); c.quadraticCurveTo(bx-H*.05,by-H*.016,bx,by-H*.014); c.quadraticCurveTo(bx+H*.055,by-H*.016,bx+H*.1,by+H*.006); c.closePath(); c.fill();
      c.strokeStyle=gl; c.lineWidth=Math.max(.8,u*.9); c.beginPath(); for(let k=0;k<22;k++){ const X=bx-H*.09+k*H*.0085, Y=by-H*.012*Math.sin(Math.PI*(k/21))+H*.004; c.moveTo(X,Y); c.lineTo(X+((k%3)-1)*u,Y-H*(.006+(k%4)*.002)); } c.stroke(); }
    // limbs reaching out before they bend down, thicker where they leave the trunk, and a solid crotch where they meet (no sky through the fork)
    c.fillStyle=wood; c.beginPath(); c.ellipse(fork.x,fork.y-H*.006,H*.028,H*.022,0,0,7); c.fill();
    for(const lb of limbs){ c.strokeStyle=wood; c.lineWidth=Math.max(1.4,lb.w); c.beginPath(); c.moveTo(lb.x0,lb.y0); c.quadraticCurveTo(lb.mx,lb.my,lb.x1,lb.y1); c.stroke();
      c.lineWidth=Math.max(2,lb.w*1.9); c.beginPath(); c.moveTo(lb.x0,lb.y0); c.quadraticCurveTo(lb.x0+(lb.mx-lb.x0)*.3,lb.y0+(lb.my-lb.y0)*.3,lb.x0+(lb.mx-lb.x0)*.45,lb.y0+(lb.my-lb.y0)*.45); c.stroke();
      c.strokeStyle=v3rgba(P.rim,.12+P.d*.3); c.lineWidth=Math.max(.7,lb.w*.3); c.beginPath(); c.moveTo(lb.x0,lb.y0-lb.w*.3); c.quadraticCurveTo(lb.mx,lb.my-lb.w*.3,lb.x1,lb.y1-lb.w*.3); c.stroke(); }
    // the dark inner curtain (still): depth inside the tree
    for(const st of inner) strand(st,leafD,Math.max(1.4,u*2.2));
    // crown: uneven tufts along the limbs, dark under, lit on top, never a dome
    const r=v3rng(617), tuft=(col,k,lift,keep)=>{ c.fillStyle=col; c.beginPath(); for(const lb of limbs){ for(let s=.2;s<=1;s+=.11){ if(keep&&!keep(s)) continue; const m=1-s, px=m*m*lb.x0+2*m*s*lb.mx+s*s*lb.x1, py=m*m*lb.y0+2*m*s*lb.my+s*s*lb.y1, rr=H*(.016+r()*.014)*k; c.moveTo(px+rr,py-lift); c.ellipse(px+(r()-.5)*H*.012,py-lift+rr*.35,rr*.95,rr*1.2,0,0,7); } } c.fill(); };
    tuft(leafD,.9,0); tuft(leafM,.7,H*.005); tuft(leafL,.42,H*.011,s=>s>.35); tuft(edge,.22,H*.016,s=>s>.55);
    if(P.d>.05){ c.fillStyle=v3rgba(P.rim,.22*P.d); c.beginPath(); for(const lb of limbs){ if(lb.x1<bx-H*.05) continue; c.moveTo(lb.x1+H*.014,lb.y1-H*.012); c.arc(lb.x1,lb.y1-H*.012,H*.014,0,7); } c.fill(); }
  } else { const C=G2.curt[part]; if(!C) return;
    // a curtain: mid strands first, then the lit ones on the outside; the longest reach the water and break its line
    for(const st of C.strands) if(st.tone<2) strand(st,st.tone===0?leafD:leafM,Math.max(1.3,u*2));
    for(const st of C.strands) if(st.tone===2) strand(st,leafL,Math.max(1.1,u*1.7));
    c.strokeStyle=v3rgba(edge,.55); c.lineWidth=Math.max(.8,u*1.1); c.beginPath(); for(const st of C.strands){ if(st.tone<2) continue; c.moveTo(st.px+st.lean*H*.012,st.py+st.len*.15); c.lineTo(st.px+st.lean*H*.016,st.py+st.len*.6); } c.stroke(); }
  c.lineCap='butt'; }
/* its light is the light of the scenery picture on screen (V3CACHE.P), never the live palette: a light change paints the scenery ahead over
   a few frames and then fades it in over seconds, so after the clock jumped from night to day the willow was already lit as full day on a
   still-dark scene (director, 2026-12-01, iPhone: "Willow ... has lighting issues and looks wierd"). When that light changes, its old
   pictures (V3WIL.pc) stand in for layers not repainted yet and fade out on top exactly as the scenery's old picture does (V3PREV) */
function v3willow(P0,t,hz){ if(!(W>8&&H>8&&hz>0)) return; /* never on a zero-size scene (Codex DL-02) */ const P=(V3CACHE&&V3CACHE.P)||P0, DP=Math.min(DPR||1,2), key=W+'|'+H+'|'+DP+'|'+P.key, /* the density is in the key, so a new one repaints (Codex DL-04) */ gkey=W+'|'+H+'|'+Math.round(hz);
  if(!V3WIL.geo||V3WIL.geo.key!==gkey){ V3WIL.geo=v3willowGeo(hz); V3WIL.geo.key=gkey; V3WIL.k=''; V3WIL.c=[]; V3WIL.t=[]; }
  const G2=V3WIL.geo, n=G2.curt.length+1, box=i=>i===0?G2.still:G2.curt[i-1];
  const paint=i=>{ const b=box(i), w=Math.max(1,Math.ceil((b.x1-b.x0)*DP)), h=Math.max(1,Math.ceil((b.y1-b.y0)*DP)); let C=V3WIL.c[i]; if(!C){ C=V3WIL.c[i]=document.createElement('canvas'); } if(C.width!==w||C.height!==h){ C.width=w; C.height=h; }
    const c=C.getContext('2d'); c.setTransform(1,0,0,1,0,0); c.clearRect(0,0,w,h); c.setTransform(DP,0,0,DP,-b.x0*DP,-b.y0*DP); v3willowPaint(c,P,hz,G2,i-1); V3WIL.t[i]=key; };
  if(V3WIL.k!==key){ const first=!V3WIL.c.length; V3WIL.k=key; if(first){ for(let i=0;i<n;i++) paint(i); } else { if(!V3WIL.pc) V3WIL.pc=V3WIL.c; V3WIL.c=[]; V3WIL.t=[]; } } /* first picture: all at once; a new light level: one layer a frame, the old pictures kept to fade from (a second change mid-fade keeps the complete old set, never a half-painted one: Codex DL-02) */
  for(let j=0;j<n;j++){ if(V3WIL.t[j]!==key){ paint(j); break; } }
  // wind: barely there when calm, more in rain, much more in a storm; gusts now and then move the whole tree together
  let wk='Clear'; try{ wk=weather().k; }catch(e){ oops('f3_foliage:weather',e); } const wa=typeof wx3A==='function'?wx3A():1, storm=wk==='Storm'?wa:0, rain=wk==='Rain'?wa:0;
  const gust=Math.pow(Math.max(0,Math.sin(t*.11)),6), amp=.012+.018*gust+.03*rain+.07*storm;
  const sks=[]; for(let i=0;i<G2.curt.length;i++){ const C=G2.curt[i], lag=C.outer*.7; sks.push(amp*(Math.sin(t*.55-lag+C.ph)*.8+Math.sin(t*1.25-lag*1.4+C.ph*1.7)*.2)); }
  const pc=V3WIL.pc, done=V3WIL.t.length===n&&V3WIL.t.every(v=>v===key), fk=(pc&&V3PREV&&V3PREV.t0>0)?Math.min(1,(performance.now()-V3PREV.t0)/1000/v3fade()):1, oldA=pc?1-v3s(fk):0;
  if(pc&&done&&oldA<=0) V3WIL.pc=null; /* the fade is over and every new layer is painted: the old pictures go */
  /* every layer in its own place in the stack (Codex DL-03): its new picture once painted, else its old one; while the fade runs, the old
     picture of a repainted layer is laid over it at once, so the order never changes. The faint reflection takes one picture per layer and
     no overlay, so it never grows stronger mid-fade (Codex DL-01) */
  const pic=i=>V3WIL.t[i]===key?V3WIL.c[i]:(pc&&pc[i]), over=i=>(pc&&oldA>0&&V3WIL.t[i]===key)?pc[i]:null;
  const put=(cv,i)=>{ if(!cv) return; if(i===0){ g.drawImage(cv,G2.still.x0,G2.still.y0,G2.still.x1-G2.still.x0,G2.still.y1-G2.still.y0); return; } const C=G2.curt[i-1]; g.save(); g.translate(C.ax,C.ay); g.transform(1,0,sks[i-1],1,0,0); g.drawImage(cv,C.x0-C.ax,0,C.x1-C.x0,C.y1-C.y0); g.restore(); };
  const draw=(a0,fade)=>{ for(let i=0;i<n;i++){ g.globalAlpha=a0; put(pic(i),i); const o=fade&&over(i); if(o){ g.globalAlpha=a0*oldA; put(o,i); } } g.globalAlpha=1; };
  // its reflection first: the whole tree upside down about the bank, faint and clipped to the water (overnight 2026-12-01: the pond reflected everything but the willow)
  { const ry=G2.by; g.save(); g.beginPath(); g.rect(G2.still.x0-H*.05,hz,G2.still.x1-G2.still.x0+H*.1,H-hz); g.clip(); g.translate(0,ry); g.scale(1,-.5); g.translate(0,-ry); draw(.17,false); g.restore(); }
  draw(1,true); }
