// =====================================================================
// Stonebrook River: its whole scene in one file (Clean Scenes 5, 2026-11-22): the scene itself, then every piece drawn on top, in the
// order they draw (each hook: land = the cached still scenery, sky, live = moving things, fore = the bottom edge). Shared layers
// (weather, the float's wake, wind gusts, depth haze and motes) are added here by name, at their place in that order. Its colours stay
// in V3PAL (f_v3scene.js / f2_areas.js) and shared drawing helpers stay in their files.
// =====================================================================
V3SCENES.river = {
  land(x,P,hz,cnv){
    // distant rolling hills, layered with haze
    v3hillBand(x,hz+1,[[0,.1*H],[.18,.15*H],[.36,.11*H],[.55,.16*H],[.74,.12*H],[.92,.15*H],[1,.13*H]],mix(P.far,P.farHaze,.25));
    const hg=x.createLinearGradient(0,hz-.16*H,0,hz); hg.addColorStop(0,v3rgba(P.farHaze,0)); hg.addColorStop(1,v3rgba(P.farHaze,.45)); x.fillStyle=hg; x.fillRect(0,hz-.16*H,W,.16*H);
    riverVillage(x,P,hz);
    x.save(); v3hillBand(x,hz+1,[[0,.07*H],[.2,.05*H],[.4,.075*H],[.6,.045*H],[.8,.07*H],[1,.06*H]],P.hill); x.clip();
    /* map redo (director, 2026-11-22: "the hills don't look right", every water's hills alike): the near hills are farmland, a patchwork of
       fields in slightly different greens and wheat, split by dark hedgerows with little round shrubs along them */
    { const fr=v3rng(83), cols=[mix(P.hill,'#ffffff',.08),mix(P.hill,'#000000',.08),mix(P.hill,'#d8c08a',.35),mix(P.hill,P.leaf,.4)], hedge=mix(P.hill,'#14200e',.45);
      let X=-W*.02; while(X<W){ const w=W*(.05+fr()*.07), sl=W*(.01+fr()*.02); x.fillStyle=cols[Math.floor(fr()*4)]; x.beginPath(); x.moveTo(X,hz+2); x.lineTo(X+sl,hz-H*.09); x.lineTo(X+w+sl,hz-H*.09); x.lineTo(X+w,hz+2); x.closePath(); x.fill();
        x.strokeStyle=hedge; x.lineWidth=Math.max(1.2,H*.0025); x.beginPath(); x.moveTo(X,hz+2); x.lineTo(X+sl,hz-H*.09); x.stroke(); x.fillStyle=hedge; for(let k=0;k<4;k++){ const u=fr(); x.beginPath(); x.arc(X+sl*u,hz+2-(H*.092)*u,H*.0035,0,7); x.fill(); } X+=w; }
      x.strokeStyle=hedge; x.lineWidth=Math.max(1,H*.002); x.beginPath(); x.moveTo(0,hz-H*.022); x.bezierCurveTo(W*.3,hz-H*.03,W*.6,hz-H*.015,W,hz-H*.026); x.stroke(); }
    x.restore();
    // groves of round trees on both banks (back row smaller and hazier)
    const r=v3rng(29);
    for(let i=0;i<10;i++){ const tx=W*(.02+i*.04+r()*.02); v3tree(x,tx,hz+1,H*(.07+r()*.03),Object.assign({},P,{leaf:mix(P.back,P.farHaze,.15)}),40+i,P.d*.2); }
    for(let i=0;i<5;i++){ const tx=W*(.8+i*.045+r()*.02); v3tree(x,tx,hz+1,H*(.07+r()*.03),Object.assign({},P,{leaf:mix(P.back,P.farHaze,.15)}),60+i,P.d*.2); }
    // a hazy far row behind the groves, varied heights, so the banks read in depth
    for(let i=0;i<16;i++){ const tx=W*(i*.065+r()*.03); if(tx>W*.4&&tx<W*.78) continue; v3leafTree(x,tx,hz,H*(.045+r()*.03),P,90+i,{leaf:mix(P.back,P.farHaze,.45),wide:.3+r()*.12}); }
    for(const [fx,fh,sd] of [[.04,.12,1],[.11,.1,2],[.19,.13,3],[.29,.09,4]]) v3tree(x,W*fx,hz+2,H*fh,Object.assign({},P,{leaf:P.front}),sd,P.d*.5);
    v3bushes(x,-W*.01,W*.36,hz+3,H*.022,P,71,{leaf:mix(P.leaf,P.front,.3)}); v3bushes(x,W*.77,W*1.01,hz+3,H*.02,P,73,{leaf:mix(P.leaf,P.front,.3)});
    v3reeds(x,-W*.01,W*.3,hz+4,H*.03,mix(P.leaf,P.front,.45),75,{heads:mix(P.cabin,"#5a3a1a",.4)}); v3reeds(x,W*.8,W*1.01,hz+4,H*.028,mix(P.leaf,P.front,.45),77);
    v3flowers(x,W*.0,W*.34,hz+H*.004,hz+H*.016,["#f4e06a","#ffffff","#f49ac0"],79,30);
    // the mill on the right bank: stone base, timber upper floor, roof
    { const mx=W*.88, mb=hz-H*.005, mw=rvH()*.13, mh=rvH()*.08;
      x.fillStyle=P.stone; x.fillRect(mx-mw/2,mb-mh*.45,mw,mh*.45); x.fillStyle=v3rgba(P.stoneD,.6); for(let i=0;i<4;i++) x.fillRect(mx-mw/2,mb-mh*.45+i*mh*.11,mw,1);
      x.fillStyle=P.cabin; x.fillRect(mx-mw/2,mb-mh,mw,mh*.55); x.fillStyle=mix(P.cabin,'#000000',.3); for(let i=1;i<4;i++) x.fillRect(mx-mw/2+i*mw/4,mb-mh,1.4,mh*.55);
      x.fillStyle=P.roof; x.beginPath(); x.moveTo(mx-mw*.62,mb-mh+1); x.lineTo(mx,mb-mh*1.55); x.lineTo(mx+mw*.62,mb-mh+1); x.closePath(); x.fill();
      x.strokeStyle=v3rgba(P.rim,.35+P.d*.4); x.lineWidth=1; x.beginPath(); x.moveTo(mx+1,mb-mh*1.53); x.lineTo(mx+mw*.6,mb-mh); x.stroke();
      x.fillStyle=mix(P.cabin,'#000000',.5); x.fillRect(mx+mw*.12,mb-mh*.85,mw*.14,mh*.22); x.fillRect(mx-mw*.3,mb-mh*.85,mw*.14,mh*.22);
      x.fillStyle=mix(P.leaf,'#000000',.1); for(let i=0;i<6;i++){ x.beginPath(); x.arc(mx-mw/2+i*mw*.2,mb-mh*.45,H*.006,0,7); x.fill(); } }
    riverMillWorks(x,P,hz); /* the wheel pit, its bearing post and the flume on its trestle (cc_river06.js) */
    v3water(x,P,hz,cnv);
    riverJetty(x,P,hz);
    riverBridge(x,P,hz,cnv); /* drawn after the water and its shallows: its feet stand in the river in front of the far bank, with its own reflection */
  },
  live(P,t,hz,sun){ const FX=S.settings.effects, d=P.d, night=P.night;
    /* a fly fisher wading mid-river in chest waders (overnight, 2026-11-23: Stonebrook's own expansion, its fly-fishing culture): he false-casts,
       the line rolling out in a loop behind and in front of him, and lays it on the water; his rings spread where he stands; at night he has
       gone home */
    if(night<.6){ const fx=W*.6, fy=Math.max(hz+H*.07,hz+rvH()*.028+H*.075) /* well out in front of the bridge's feet, so his false cast never loops up across the arches (director, 2026-12-01, iPhone: "fisherman in waters line glitched out") */, s=H*.0048, N=c0=>mix(c0,P.wMid,night*.6), cyc=(t%7)/7, rodA=cyc<.5?-1.1+Math.sin(cyc*2*Math.PI)*.8:-1.1+.75*Math.min(1,(cyc-.5)/.12) /* the rod lowers smoothly as the line settles */, a=1-night/.6; g.save(); g.globalAlpha=a;
      g.strokeStyle=v3rgba(mix(P.wTop,'#ffffff',.6),.45); g.lineWidth=1; for(let k=0;k<2;k++){ const q=((t*.5+k*.5)%1); g.beginPath(); g.ellipse(fx,fy,s*(3+q*6),s*(.6+q*1.2),0,0,7); g.stroke(); }
      g.fillStyle=N('#4a5a3a'); g.beginPath(); g.ellipse(fx,fy-s*1.6,s*1.5,s*2.2,0,0,7); g.fill(); g.fillStyle=N('#6a4a32'); g.fillRect(fx-s*1.4,fy-s*3.6,s*2.8,s*.6); g.fillStyle=N('#c8987a'); g.beginPath(); g.arc(fx,fy-s*4.6,s*.8,0,7); g.fill(); g.fillStyle=N('#5a5040'); g.fillRect(fx-s*1.3,fy-s*5.4,s*2.6,s*.5); g.fillRect(fx-s*.7,fy-s*6,s*1.4,s*.7); /* waders, vest, face, a felt hat */
      const hx=fx+s*.8, hy=fy-s*3, tx=hx+Math.cos(rodA)*s*9, ty=hy+Math.sin(rodA)*s*9; g.strokeStyle=N('#3a2a1a'); g.lineWidth=Math.max(1,s*.25); g.beginPath(); g.moveTo(hx,hy); g.lineTo(tx,ty); g.stroke(); /* the fly rod */
      g.strokeStyle=v3rgba('#f4f0e0',.7); g.lineWidth=1; g.beginPath(); g.moveTo(tx,ty); { const k=cyc<.5?0:Math.min(1,(cyc-.5)/.12), p=Math.min(cyc,.5)/.5; let ex=tx+s*16*Math.cos(p*Math.PI*2), ey=ty-s*2.5*Math.sin(p*Math.PI*2); ex+=(tx+s*18-ex)*k; ey+=(fy-ey)*k; g.quadraticCurveTo((tx+ex)/2,(ty+ey)/2-s*1.5*(1-k),ex,ey); } g.stroke(); g.restore(); } /* the line's end swings back and forth through the false cast and then settles onto the water, one continuous motion, kept low so it never loops up across the bridge (Codex DL-01, DL-02) */
    // the mill window glows after dusk
    const lit=clamp(night*1.2+d*.8,0,1), mx=W*.88, mb=hz-H*.005, mw=rvH()*.13, mh=rvH()*.08;
    if(lit>.05){ for(const wx of [mx+mw*.12,mx-mw*.3]){ v3glow(g,wx+mw*.07,mb-mh*.74,mh*.6,'rgba(255,200,110,.9)',lit*.45); g.fillStyle=v3rgba('#ffcf7a',.3+lit*.7); g.fillRect(wx,mb-mh*.85,mw*.14,mh*.22); } }
    // the waterwheel (reworked in round 6, see cc_river06.js)
    riverWheel(P,t,hz,mx,mb,mw,mh,FX);
    v3glitter(P,t,hz,sun);
    v3mist(P,t,hz,.12*(1-night)*(1-d)+.16*d+.08*night);
    // fast current lines flowing right to left at many depths
    g.strokeStyle=v3rgba(mix(P.wTop,'#ffffff',.55),.28); g.lineWidth=1;
    /* never across the jetty or the moored rowboat (director, 2026-11-22: "water running through them") */
    const jx=W*.79, jl=rvH()*.034; g.save(); g.beginPath(); g.rect(0,hz,W,H); g.rect(jx-W*.026/2-rvH()*.0038*22,hz-2,W*.026+rvH()*.0038*22+4,jl+rvH()*.03); g.rect(W*.354,hz-2,W*.352,rvH()*.028+3) /* nor across the bridge's piers (riverBridge: W*.37 to W*.69 plus its abutments, feet at hz+rvH*.028; Codex DL-03) */; g.clip('evenodd');
    for(let r0=0;r0<12;r0++){ const y=hz+H*.025+Math.pow(r0/12,1.4)*(H-hz)*.95, sp=W*(.06+r0*.012), len=W*(.02+r0*.006), spd=W*(.05+r0*.01);
      g.beginPath(); for(let X=W+sp-((t*spd+r0*71)%sp);X>-len;X-=sp){ const yy=y+Math.sin(X*.03+r0)*1.2; g.moveTo(X,yy); g.lineTo(X+len,yy+.4); } g.stroke(); }
    g.restore();
    // river rocks with foam churning around them (kept off the casting line)
    const foam=mix(P.wTop,'#ffffff',.75);
    for(const [rx,ry,rw,sd] of [[.43,.62,.026,1],[.82,.88,.038,2],[.6,.95,.032,3]]){ const X=W*rx, Y=H*ry, w=W*rw;
      // dark wake behind the rock (downstream = left), then the rock, then foam on top
      g.fillStyle=v3rgba(P.wBot,.35); g.beginPath(); g.moveTo(X-w*.6,Y-w*.06); g.quadraticCurveTo(X-w*2.2,Y-w*.02,X-w*3.4,Y+w*.02); g.quadraticCurveTo(X-w*2.2,Y+w*.16,X-w*.6,Y+w*.14); g.closePath(); g.fill();
      v3rock(g,X,Y,w,w*.62,P,null,true,sd);
      // a pillow of water piling up against the upstream face, wobbling
      g.fillStyle=v3rgba(foam,.75); g.beginPath(); for(let i=0;i<=10;i++){ const a=-.55+i/10*1.45, rr=w*(1.06+.06*Math.sin(t*5+i*1.9+sd)); const px=X+Math.cos(a)*rr, py=Y+w*.05+Math.sin(a)*w*.15; i?g.lineTo(px,py):g.moveTo(px,py); } for(let i=10;i>=0;i--){ const a=-.55+i/10*1.45; g.lineTo(X+Math.cos(a)*w*.94,Y+w*.05+Math.sin(a)*w*.1); } g.closePath(); g.fill();
      // foam beads hugging the waterline, breathing
      for(let i=0;i<9;i++){ const u=i/8, bx=X-w*.95+u*w*1.9, by=Y+w*.1+Math.sin(u*Math.PI)*w*.06, a=.35+.3*Math.sin(t*3+i*2.3+sd); g.fillStyle=v3rgba(foam,a); g.beginPath(); g.ellipse(bx,by,w*(.09+.04*Math.sin(i*1.7)),w*.035,0,0,7); g.fill(); }
      // the V of the wake and bubbles riding it downstream
      g.strokeStyle=v3rgba(foam,.35); g.lineWidth=1; g.beginPath(); g.moveTo(X-w*.9,Y+w*.14); g.quadraticCurveTo(X-w*2,Y+w*.3,X-w*3.2,Y+w*.26); g.moveTo(X-w*.9,Y-w*.04); g.quadraticCurveTo(X-w*2,Y-w*.12,X-w*3.2,Y-w*.08); g.stroke();
      for(let i=0;i<7;i++){ const k=((t*.8+i/7)%1), fx=X-w*1.0-k*w*2.6, fy=Y+w*.05+Math.sin(k*7+i*2)*w*.1; g.fillStyle=v3rgba(foam,.6*(1-k)); g.beginPath(); g.ellipse(fx,fy,w*.08*(1-k*.6),w*.03,0,0,7); g.fill(); } }
    v3fishRing(P,t,hz,6.1,.45,.9);
    // a heron stands in the shallows by the far bank, dipping its head now and then
    { const hx=W*.955, hy=hz+H*.022 /* in the shallows at the reeds, close to the bank (director asked whether it made sense out in the river) */, s=H*.0016, dip=((t%11)>9.6)?Math.sin(((t%11)-9.6)/1.4*Math.PI):0, hc=mix('#8a94a4',P.front,night*.6);
      /* thin, true-to-life legs with a little backward knee, standing in a slow ripple */
      { const lc=mix('#c8a060',P.front,.35+night*.4); g.strokeStyle=lc; g.lineWidth=Math.max(.6,s*.95); g.lineCap='round'; g.beginPath(); g.moveTo(hx-s*3.2,hy+s*1); g.lineTo(hx-s*2.6,hy-s*8); g.lineTo(hx-s*2.2,hy-s*16); g.moveTo(hx+s*.8,hy+s*1); g.lineTo(hx+s*.2,hy-s*8); g.lineTo(hx-s*.4,hy-s*16); g.stroke();
        g.fillStyle=lc; g.beginPath(); g.arc(hx-s*2.6,hy-s*8,s*.8,0,7); g.arc(hx+s*.2,hy-s*8,s*.8,0,7); g.fill();
        for(let k=0;k<2;k++){ const ph=((t*.35+k*.5)%1); g.strokeStyle=v3rgba(mix(P.wTop,'#ffffff',.5),.4*(1-ph)); g.lineWidth=Math.max(.5,s*.7); g.beginPath(); g.ellipse(hx-s*1.2,hy+s*1.2,s*(4+ph*9),s*(1+ph*2.2),0,0,7); g.stroke(); } }
      g.fillStyle=hc; g.beginPath(); g.ellipse(hx-s*2,hy-s*20,s*8,s*5,-.3,0,7); g.fill(); g.strokeStyle=hc; g.lineWidth=s*2.2; g.beginPath(); g.moveTo(hx+s*4,hy-s*23); g.quadraticCurveTo(hx+s*9,hy-s*30+dip*s*10,hx+s*6+dip*s*8,hy-s*34+dip*s*18); g.stroke();
      g.fillStyle=hc; g.beginPath(); g.arc(hx+s*6+dip*s*8,hy-s*35+dip*s*18,s*2.6,0,7); g.fill(); g.fillStyle=mix('#e8b030',P.front,night*.5); g.beginPath(); g.moveTo(hx+s*8+dip*s*8,hy-s*35.5+dip*s*18); g.lineTo(hx+s*15+dip*s*10,hy-s*34+dip*s*22); g.lineTo(hx+s*8+dip*s*8,hy-s*34+dip*s*18); g.fill(); }
    // a kingfisher darts low over the water now and then
    if(FX&&night<.6){ const per=13, k=(t%per)/per; if(k<.18){ const e=k/.18, kx=W*(1.05-e*1.2), ky=hz+H*(.1+Math.sin(e*Math.PI*3)*.015), s=H*.006;
      g.strokeStyle=v3rgba('#5ac8e8',.25); g.lineWidth=2; g.beginPath(); g.moveTo(kx+s*2,ky); g.lineTo(kx+s*10,ky+s*.5); g.stroke();
      g.fillStyle='#2a8ad8'; g.beginPath(); g.ellipse(kx,ky,s*1.6,s*.9,0,0,7); g.fill(); g.fillStyle='#f08a3a'; g.beginPath(); g.ellipse(kx+s*.2,ky+s*.4,s*1,s*.5,0,0,7); g.fill(); g.fillStyle='#1a1a1a'; g.beginPath(); g.moveTo(kx-s*1.4,ky-s*.2); g.lineTo(kx-s*3,ky); g.lineTo(kx-s*1.4,ky+s*.2); g.fill(); } }
  },
  fore(P,t){ // river stones and ferns in the corner
    const b=H+2; v3rock(g,W*.95,b-H*.02,W*.05,H*.04,P); v3rock(g,W*.995,b-H*.05,W*.03,H*.03,P);
    for(let i=0;i<6;i++){ const fx=W*(.9+i*.015), sw=Math.sin(t*1.1+i)*H*.006; g.strokeStyle=mix('#4a8a4a',P.front,.3+P.night*.4); g.lineWidth=Math.max(1.2,H*.004); g.beginPath(); g.moveTo(fx,b); g.quadraticCurveTo(fx-H*.03+sw,b-H*.08,fx-H*.06+sw,b-H*.09); g.stroke();
      g.fillStyle=mix('#5a9a5a',P.front,.3+P.night*.4); for(let j=1;j<6;j++){ const k=j/6, px=fx-H*.06*k+sw*k, py=b-H*.085*Math.sin(k*Math.PI*.6); g.beginPath(); g.ellipse(px,py-H*.006,H*.008,H*.003,-.8,0,7); g.ellipse(px,py+H*.004,H*.008,H*.003,.6,0,7); g.fill(); } }
  }
};
wx3SkyLayer('river');
m33wrap('river','live',function(P,t,hz){ const night=P.night, FX=S.settings.effects;
  for(let i=0;i<2;i++){ const per=24, k=((t+i*2.5)%per)/per; if(k>.32) continue; const e=k/.32, up=Math.sin(e*Math.PI), x=W*(.25+i*.035)+e*W*.035, y=hz+H*(.17+i*.012) /* clear water between the dock and the first rock (they swam through it at .36-.44) */, s=H*.005, oc=mix('#5a3a24',P.wMid,.2+night*.5);
    g.save(); g.beginPath(); g.rect(0,0,W,y); g.clip(); g.fillStyle=oc; g.beginPath(); g.ellipse(x,y+s*2*(1-up),s*1.6,s*2.6*up+.1,.2,0,7); g.fill(); g.beginPath(); g.ellipse(x+s*.6,y-s*2.4*up+s*2*(1-up),s*1.5,s*1.2*up+.1,0,0,7); g.fill(); g.fillStyle=mix('#c8a880',P.wMid,.2+night*.5); g.beginPath(); g.ellipse(x+s*1.2,y-s*2*up+s*2*(1-up),s*.8,s*.6*up+.05,0,0,7); g.fill(); m33dot(g,x+s*1.1,y-s*2.9*up+s*2*(1-up),s*.28*up,'#14100c'); g.restore();
    if(FX){ g.strokeStyle=v3rgba(mix(P.wTop,'#ffffff',.6),.5*up); g.lineWidth=1; g.beginPath(); g.ellipse(x,y+1,s*(2.6+e*4),s*(.6+e*.8),0,0,7); g.stroke(); } }
});
m33wrap('river','live',function(P,t,hz){ const lc=['#d8a03a','#c8603a','#8aa84a'];
  for(let i=0,n=gfxHigh()?9:6;i<n;i++){ const lane=hz+H*(.2+(i%6)*.1+(i>5?.05:0)), sp=.012+i*.004, x=W*(1.15-(((i*.29+t*sp)%1.3)+1.3)%1.3) /* downstream is left (director, 2026-11-22) */, y=lane+Math.sin(t*.9+i*2)*H*.006, s=H*(.006+(i%3)*.0015), r=t*.4+i;
    g.save(); g.translate(x,y); g.rotate(r); g.fillStyle=mix(lc[i%3],P.wMid,.2+P.night*.5); g.beginPath(); g.moveTo(-s*1.4,0); g.quadraticCurveTo(0,-s,s*1.4,0); g.quadraticCurveTo(0,s,-s*1.4,0); g.fill(); g.strokeStyle=v3rgba('#000000',.2); g.lineWidth=.6; g.beginPath(); g.moveTo(-s*1.2,0); g.lineTo(s*1.2,0); g.stroke(); g.restore();
    g.strokeStyle=v3rgba(mix(P.wTop,'#ffffff',.5),.25); g.lineWidth=.8; g.beginPath(); g.ellipse(x,y+1,s*2.2,s*.5,0,0,7); g.stroke(); } });
wx3WaterLayer('river');
l3wakeLayer('river');
l3gustLayer('river');
m33wrap('river','live',function(P,t,hz){ if(!S.settings.effects) return; const foam=mix(P.wTop,'#ffffff',.7); g.strokeStyle=v3rgba(foam,.4); g.lineWidth=1;
  for(const [rx,ry] of [[.43,.21],[.6,.45],[.82,.43]]){ for(let k=0;k<3;k++){ const q=((t*.5+k/3)%1), x=W*rx-q*W*.06-W*.02, y=hz+H*ry-H*.004+Math.sin(q*6+k)*H*.004; g.globalAlpha=.6*(1-q); g.beginPath(); g.moveTo(x,y); g.lineTo(x+W*.02,y+H*.002); g.stroke(); } } g.globalAlpha=1; });
depthHazeLayer('river');
m33wrap('river','live',function(P,t,hz){ const night=P.night, d=P.d, lit=clamp(night*1.2+d*.7,0,1), hh=rvH()*.017, hw=rvH()*.024;
  if(lit>.05){ g.fillStyle=v3rgba('#ffcf7a',.25+lit*.7); for(const [fx,dy,big] of RV_HOUSES){ const bx=W*fx, by=rvBaseY(hz,dy), w=hw*(big?1.15:.9), h=hh*(big?1.05:.9), on=(Math.sin(fx*91)+1)/2<.75+lit*.25;
      if(!on) continue; g.fillRect(bx-w*.3,by-h*.62,w*.14,h*.26); if(big) g.fillRect(bx+w*.05,by-h*.62,w*.14,h*.26); }
    const cx=W*RV_CHURCH, by=rvBaseY(hz,RV_CHURCH_DY); v3glow(g,cx-hw*1.5*.18,by-hh*2.1*.72,hw*.9,'rgba(255,210,130,.9)',lit*.35); }
  // chimney smoke drifting downstream (left) by day and dusk
  if(S.settings.effects&&night<.7){ for(const [fx,dy,big] of RV_HOUSES){ if(!big) continue; const w=hw*1.15, h=hh*1.05, sx=W*fx+w*.31, sy=rvBaseY(hz,dy)-h-h*.95;
      for(let k=0;k<4;k++){ const q=((t*.12+k/4+fx*7)%1); g.fillStyle=v3rgba(mix('#e8e8ee',P.farHaze,.3),.28*(1-q)*(1-night)); g.beginPath(); g.arc(sx-q*rvH()*.03,sy-q*rvH()*.035,rvH()*(.003+q*.006),0,7); g.fill(); } } }
});
depthMotesLayer('river');
/* Stonebrook's stone road bridge (director's architecture note, 2026-12-01, phase 2). Designed around its three arches: the openings come
   first, then the piers with their cutwaters, the spandrel wall, a cornice and a solid parapet; the road runs down to each bank on an
   embankment with a stone wing wall and a grassy bank. Its feet stand in the river a little in front of the far bank (below the horizon),
   so the river is seen running on upstream through every arch with the far bank above it. Drawn once into the stored scenery after the
   water, with its own short reflection broken by the ripples (never the mirror pass's perfect circles). Nothing here runs per frame. */
const RV_BR={cv:null};
function riverBridge(x,P,hz,cnv){ const u=rvH(), dp=Math.max(1,cnv.width/W), xa=W*.37, xb=W*.69, pierW=Math.max(8,W*.024), n=3, o=(xb-xa-pierW*(n-1))/n, r=o/2,
    fy=hz+u*.028, sy=fy-u*.008, crown=sy-r, road=crown-u*.018, pt=road-u*.02, appr=W*.06, bank=W*.085, haze=.1,
    nt=P.night||0, St=c0=>mix(mix(c0,P.farHaze,haze),P.far,nt*.35) /* distant stone sinks into the night */, stone=St(P.stone), stoneD=St(P.stoneD), lite=mix(stone,P.rim,.18*(1-nt*.7)), wet=mix(stoneD,'#10201a',.35), grass=St(mix(P.leaf,P.front,.25)), grassD=St(mix(P.leaf,P.front,.55));
  const ox=xa-bank-W*.03, oy=pt-u*.012, ow=(xb+bank+W*.03)-ox, oh=fy+u*.004-oy;
  const c=RV_BR.cv||(RV_BR.cv=document.createElement('canvas')); c.width=Math.ceil(ow*dp); c.height=Math.ceil(oh*dp); const q=c.getContext('2d'); q.setTransform(dp,0,0,dp,-ox*dp,-oy*dp); q.clearRect(ox,oy,ow,oh);
  const ax=i=>xa+r+i*(o+pierW), R=v3rng(4207), bankX=side=>side<0?xa-bank:xb+bank;
  /* the road: level over the arches and abutments, then easing down to the top of each bank */
  const rampY=(X,side)=>{ const e=side<0?xa-W*.022:xb+W*.022, t=clamp((X-e)*side/appr,0,1); return road+(hz-u*.012-road)*(t*t*(3-2*t)); };
  const roadY=X=>X<xa?rampY(X,-1):X>xb?rampY(X,1):road, X0=bankX(-1)+W*.012, X1=bankX(1)-W*.012;
  const arch=(p,i,dd,k)=>{ const cx=ax(i); p.moveTo(cx+r*k,fy+2); p.lineTo(cx+r*k,sy+dd); p.arc(cx,sy+dd,r*k,0,Math.PI,true); p.lineTo(cx-r*k,fy+2); p.closePath(); };
  /* 1. the whole stone body: wing walls, abutments, piers and spandrels in one outline, the arches cut through it */
  q.save(); q.beginPath(); q.moveTo(X0,hz-u*.004); for(let X=X0;X<=X1;X+=3) q.lineTo(X,roadY(X)); q.lineTo(X1,hz-u*.004); q.lineTo(xb+W*.016,fy+2); q.lineTo(xa-W*.016,fy+2); q.closePath(); /* down to the arches' own foot, so the even-odd cut leaves no strip of stone under them (Codex DL-02) */
  for(let i=0;i<n;i++) arch(q,i,0,1); q.fillStyle=stone; q.fill('evenodd'); q.clip('evenodd');
  { const rh=Math.max(3,u*.0105); for(let yy=pt,row=0;yy<fy+rh;yy+=rh,row++){ const low=clamp((yy-(fy-u*.03))/(u*.03),0,1); let X=ox+(row%2)*W*.006;
      while(X<ox+ow){ const sw=W*(.01+R()*.016)*(row%3===1?1.25:1), k=R(); q.fillStyle=mix(k<.5?stone:k<.8?mix(stone,stoneD,.35):lite,wet,low*.8); q.fillRect(X+.6,yy+.6,sw-1.2,rh-1.2); X+=sw; } } } /* coursed stone, lengths and tones varied, darker toward the water */
  const moss=q.createLinearGradient(0,fy-u*.016,0,fy); moss.addColorStop(0,v3rgba(mix(P.leaf,'#000000',.3),0)); moss.addColorStop(.6,v3rgba(mix(P.leaf,'#000000',.35),.45)); moss.addColorStop(1,v3rgba(wet,.85)); q.fillStyle=moss; q.fillRect(ox,fy-u*.016,ow,u*.017);
  const sh=q.createLinearGradient(xa,0,xb,0); sh.addColorStop(0,'rgba(0,0,0,0)'); sh.addColorStop(1,'rgba(10,8,25,.14)'); q.fillStyle=sh; q.fillRect(ox,oy,ow,oh); /* the far end a touch darker, away from the sun */
  q.restore();
  /* 2. inside each arch: the underside of the vault as a shaded band (the stone is thick), and shade on the river under it */
  for(let i=0;i<n;i++){ const cx=ax(i), dd=Math.max(3,u*.011); q.save(); q.beginPath(); arch(q,i,0,1); q.clip();
    q.beginPath(); q.rect(cx-r-2,sy-r-2,r*2+4,fy-sy+r+4); arch(q,i,dd,.96); q.fillStyle=mix(stoneD,'#141420',.35); q.fill('evenodd');
    const sg=q.createLinearGradient(0,sy-r*.3,0,fy+1); sg.addColorStop(0,'rgba(12,16,26,0)'); sg.addColorStop(1,'rgba(12,16,26,.22)'); q.fillStyle=sg; q.fillRect(cx-r,sy-r*.3,r*2,fy-sy+r*.3+2); q.restore(); }
  /* 3. the ring of wedge stones round each arch, a keystone standing proud at the crown */
  for(let i=0;i<n;i++){ const cx=ax(i), rt=Math.max(4,u*.017), ro=r+rt, m=Math.max(9,Math.round(r/6)|1);
    for(let k=0;k<m;k++){ const a0=Math.PI+k/m*Math.PI, a1=Math.PI+(k+1)/m*Math.PI, key=k===(m-1)/2, ext=key?rt*.35:0; q.fillStyle=key?mix(lite,P.rim,.15):k%2?lite:mix(stone,lite,.5);
      q.beginPath(); q.moveTo(cx+Math.cos(a0)*r,sy+Math.sin(a0)*r); q.lineTo(cx+Math.cos(a0)*(ro+ext),sy+Math.sin(a0)*(ro+ext)); q.lineTo(cx+Math.cos(a1)*(ro+ext),sy+Math.sin(a1)*(ro+ext)); q.lineTo(cx+Math.cos(a1)*r,sy+Math.sin(a1)*r); q.closePath(); q.fill();
      q.strokeStyle=v3rgba(stoneD,.8); q.lineWidth=.8; q.stroke(); } }
  /* 4. a cutwater on each pier, its pointed cap catching the light on the sun's side */
  for(let i=0;i<n-1;i++){ const px=xa+o*(i+1)+pierW*(i+.5), cw=pierW*.78, top=sy-r*.18;
    q.fillStyle=mix(stone,stoneD,.2); q.fillRect(px-cw/2,top,cw,fy-top+1); q.fillStyle=v3rgba(lite,.8); q.fillRect(px-cw/2,top,cw*.42,fy-top+1); q.fillStyle='rgba(10,10,20,.16)'; q.fillRect(px+cw*.18,top,cw*.32,fy-top+1);
    q.fillStyle=mix(stone,stoneD,.3); q.beginPath(); q.moveTo(px-cw/2-1,top); q.lineTo(px,top-cw*.8); q.lineTo(px+cw/2+1,top); q.closePath(); q.fill(); q.fillStyle=v3rgba(P.rim,(.35+P.d*.2)*(1-nt*.75)); q.beginPath(); q.moveTo(px-cw/2-1,top); q.lineTo(px,top-cw*.8); q.lineTo(px-cw*.1,top); q.closePath(); q.fill();
    q.strokeStyle=v3rgba(stoneD,.6); q.lineWidth=.7; q.beginPath(); for(let yy=top+u*.0105;yy<fy;yy+=u*.0105){ q.moveTo(px-cw/2,yy); q.lineTo(px+cw/2,yy); } q.stroke();
    const wg=q.createLinearGradient(0,fy-u*.014,0,fy); wg.addColorStop(0,v3rgba(wet,0)); wg.addColorStop(1,v3rgba(wet,.8)); q.fillStyle=wg; q.fillRect(px-cw/2,fy-u*.014,cw,u*.014); }
  /* 5. the cornice and its shadow, then the solid parapet with its coping, all following the road down the approaches */
  const band=(dy0,dy1,col)=>{ q.fillStyle=col; q.beginPath(); for(let X=X0;X<=X1;X+=3) q.lineTo(X,roadY(X)+dy0); for(let X=X1;X>=X0;X-=3) q.lineTo(X,roadY(X)+dy1); q.closePath(); q.fill(); };
  band(u*.003,u*.009,lite); band(u*.009,u*.012,v3rgba('#0a0a18',.22));
  band(-u*.016,0,mix(stone,stoneD,.12)); band(-u*.019,-u*.014,lite); band(-u*.019,-u*.0175,v3rgba(P.rim,(.5+P.d*.3)*(1-nt*.6)));
  q.strokeStyle=v3rgba(stoneD,.55); q.lineWidth=.7; q.beginPath(); for(let X=X0+W*.002;X<X1;X+=W*(.014+R()*.01)){ q.moveTo(X,roadY(X)-u*.014); q.lineTo(X,roadY(X)); } q.stroke();
  for(const side of [-1,1]){ const X=side<0?X0+W*.002:X1-W*.002, Y=roadY(X), pw=Math.max(4,u*.008); q.fillStyle=mix(stone,stoneD,.15); q.fillRect(X-pw/2,Y-u*.03,pw,u*.03); q.fillStyle=lite; q.fillRect(X-pw*.7,Y-u*.033,pw*1.4,u*.004); } /* a stone post where each parapet ends */
  /* 6. the banks: the far shore comes forward to meet each abutment as a grassy bank with stones at the water */
  for(const side of [-1,1]){ const e=side<0?xa-W*.016:xb+W*.016, far=bankX(side)-side*W*.03, mid=e-side*W*.04;
    q.fillStyle=St(mix(P.bank||P.leaf,'#4a3a2a',.3)); q.beginPath(); q.moveTo(far-side*W*.02,hz+1); q.quadraticCurveTo(mid-side*W*.01,hz+u*.004,e+side*W*.004,fy+1); q.lineTo(e+side*W*.004,fy-u*.01); q.quadraticCurveTo(mid,fy-u*.016,far,hz-u*.008); q.lineTo(far-side*W*.02,hz-u*.004); q.closePath(); q.fill();
    q.fillStyle=grass; q.beginPath(); q.moveTo(far-side*W*.03,hz-u*.003); q.lineTo(far,hz-u*.01); q.quadraticCurveTo(mid,fy-u*.022,e+side*W*.004,fy-u*.014); q.lineTo(e+side*W*.004,fy-u*.008); q.quadraticCurveTo(mid,fy-u*.012,far,hz-u*.003); q.lineTo(far-side*W*.03,hz+1); q.closePath(); q.fill();
    q.strokeStyle=grassD; q.lineWidth=1; q.beginPath(); for(let k=0;k<16;k++){ const t=k/15, X=far+(e-far)*t, Y=(hz-u*.01)+(fy-u*.014-(hz-u*.01))*t*t; q.moveTo(X,Y); q.lineTo(X+(R()-.5)*3,Y-u*(.006+R()*.008)); } q.stroke();
    for(let k=0;k<4;k++){ const t=.3+k*.18, X=far+(e-far)*t, Y=hz+(fy-hz)*t*t+u*.003, rw=u*(.006+R()*.005); q.fillStyle=mix(stoneD,'#000000',.1); q.beginPath(); q.ellipse(X,Y,rw*1.3,rw*.7,0,Math.PI,0); q.fill(); q.fillStyle=v3rgba(lite,.5); q.beginPath(); q.ellipse(X-rw*.3,Y-rw*.35,rw*.6,rw*.2,0,0,7); q.fill(); } }
  /* 7. behind it, seen through the arches: the river's far bank upstream, a low hazy bank of grass and reeds with a glint of water at its
     foot, so the farmland ends at a bank and the river runs on beneath; then the bridge, then its reflection under its feet: flipped, in thin
     strips shifted by the ripples, fading with depth */
  { const fb=St(mix(P.bank||P.leaf,P.farHaze,.3)), y0=hz+u*.004; x.fillStyle=fb; x.beginPath(); x.moveTo(xa-W*.01,y0); for(let X=xa-W*.01;X<=xb+W*.01;X+=6) x.lineTo(X,hz-u*(.004+.003*Math.sin(X*.021)+.002*Math.sin(X*.07))); x.lineTo(xb+W*.01,y0); x.closePath(); x.fill();
    x.strokeStyle=St(mix(P.leaf,P.front,.4)); x.lineWidth=1; x.beginPath(); for(let X=xa;X<xb;X+=W*.004){ const yb=hz-u*.002; x.moveTo(X,yb); x.lineTo(X+(R()-.5)*2,yb-u*(.006+R()*.008)); } x.stroke();
    x.fillStyle=v3rgba(mix(P.wTop,'#ffffff',.5),.5); x.fillRect(xa,y0,xb-xa,1);
    /* the far fields seen through each arch sit back in the distance haze, so their dark hedge lines never read as sticks inside the opening
       (director, 2026-12-01, iPhone screenshot) */
    for(let i=0;i<n;i++){ const cx=ax(i); x.save(); x.beginPath(); x.moveTo(cx+r,hz); x.lineTo(cx+r,sy); x.arc(cx,sy,r,0,Math.PI,true); x.lineTo(cx-r,hz); x.closePath(); x.clip();
      const hg=x.createLinearGradient(0,crown,0,hz-u*.004); hg.addColorStop(0,v3rgba(P.farHaze,.62)); hg.addColorStop(.7,v3rgba(P.farHaze,.25)); hg.addColorStop(1,v3rgba(P.farHaze,0)); /* fading out toward the bank, no hard edge (Codex DL-04) */ x.fillStyle=hg; x.fillRect(cx-r,crown,r*2,hz-u*.004-crown); x.restore(); } }
  x.drawImage(c,ox,oy,ow,oh);
  { const st=Math.max(2,Math.round(u/360)), ht=(fy-pt)*.85; x.save(); x.beginPath(); x.rect(ox,fy,ow,ht); x.clip();
    for(let yy=0;yy<ht;yy+=st){ const sy0=fy-yy-st, a=.34*Math.pow(1-yy/ht,1.4); if(a<.01) break; x.globalAlpha=a; const off=Math.sin(yy*.21)*(.6+yy*.035);
      x.save(); x.translate(0,fy+yy+st); x.scale(1,-1); x.drawImage(c,0,Math.max(0,(sy0-oy)*dp),c.width,st*dp,ox+off,0,ow,st); x.restore(); } /* each strip flipped too (Codex DL-05 / ARCH-01) */
    x.restore(); }
  /* 8. where the water meets the stone: a bright contact line, the current folding round each pier, shade under each arch */
  const foam=mix(P.wTop,'#ffffff',.7); x.strokeStyle=v3rgba(foam,.6); x.lineWidth=1; x.beginPath(); x.moveTo(xa-W*.016,fy+.5); x.lineTo(xb+W*.016,fy+.5); x.stroke();
  x.strokeStyle=v3rgba(foam,.45); x.beginPath(); for(let i=0;i<n-1;i++){ const px=xa+o*(i+1)+pierW*(i+.5); for(let k=0;k<3;k++){ const yy=fy+u*(.002+k*.0035), hw=pierW*(.55+k*.45); x.moveTo(px-hw,yy+u*.002); x.quadraticCurveTo(px,yy-u*.002,px+hw,yy+u*.002); } } x.stroke();
  for(let i=0;i<n;i++){ x.fillStyle='rgba(10,16,26,.12)'; x.beginPath(); x.ellipse(ax(i),fy+u*.006,r*.8,u*.005,0,0,7); x.fill(); } }
