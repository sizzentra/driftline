// =====================================================================
// Circuit Lake: its whole scene in one file (Clean Scenes 5, 2026-11-22): the scene, then its extra life and its own moment
// (WA_MORE). Its colours (WA_PAL) and the newer waters' shared drawing helpers stay in cn_waterart.js.
// =====================================================================
V3SCENES.circuit={
  sky(P,t,hz){ const r=H*.06, x=W*.8, y=hz*.3; g.save(); g.globalAlpha=.55+.15*Math.sin(t*2); g.strokeStyle='#ff6ad8'; g.lineWidth=1.5; g.beginPath(); g.arc(x,y,r,0,7); g.stroke(); for(let i=-3;i<=3;i++){ g.beginPath(); g.moveTo(x-Math.sqrt(Math.max(0,r*r-(i*r/4)**2)),y+i*r/4); g.lineTo(x+Math.sqrt(Math.max(0,r*r-(i*r/4)**2)),y+i*r/4); g.globalAlpha=.25; g.stroke(); } g.restore(); },
  land(x,P,hz,cnv){ const r=v3rng(31), neon=['#3af0ff','#ff3ab8','#b8ff3a','#ffd03a'];
    /* map redo (Claude's review: "a wall of identical towers"): stepped tops, antenna masts with blinking-light caps, pyramid crowns and one
       twin-spire landmark, outlined in neon; a few towers carry glowing vertical signs */
    for(let i=0;i<22;i++){ const bw=W*(.03+r()*.035), bx=W*(i/21)-bw/2, bh=H*(.06+r()*.2), kind=Math.floor(r()*4), top=hz-bh, nc=neon[i%4]; x.fillStyle=mix('#140a24',P.far,.3); x.fillRect(bx,top,bw,bh);
      x.beginPath(); if(kind===1){ x.rect(bx+bw*.2,top-bh*.12,bw*.6,bh*.12); x.rect(bx+bw*.35,top-bh*.2,bw*.3,bh*.08); } if(kind===2){ x.moveTo(bx,top); x.lineTo(bx+bw/2,top-bh*.18); x.lineTo(bx+bw,top); } x.fill(); if(kind===3){ x.fillRect(bx+bw/2-1,top-bh*.3,2,bh*.3); x.fillStyle=v3rgba('#ff4a6a',.9); x.fillRect(bx+bw/2-1.5,top-bh*.3-2,3,3); }
      x.strokeStyle=v3rgba(nc,.55); x.lineWidth=1; x.strokeRect(bx+.5,top+.5,bw-1,bh-1);
      if(r()<.25){ x.fillStyle=v3rgba(neon[(i+1)%4],.75); x.fillRect(bx+bw*.15,top+bh*.15,bw*.18,bh*.5); }
      for(let wy=top+4;wy<hz-3;wy+=5) for(let wx=bx+2;wx<bx+bw-2;wx+=4) if(r()<.3){ x.fillStyle=v3rgba(neon[(i+wy|0)%4],.6); x.fillRect(wx,wy,2,2); } }
    { const lx=W*.44, lw=W*.05, lh=H*.3, top=hz-lh; x.fillStyle=mix('#1a0e30',P.far,.25); for(const dx of [0,lw*.62]){ x.fillRect(lx+dx,top,lw*.38,lh); x.beginPath(); x.moveTo(lx+dx,top); x.lineTo(lx+dx+lw*.19,top-H*.07); x.lineTo(lx+dx+lw*.38,top); x.closePath(); x.fill(); }
      x.fillRect(lx,top+lh*.35,lw,H*.01); x.strokeStyle=v3rgba('#3af0ff',.8); x.lineWidth=1.4; for(const dx of [0,lw*.62]){ x.beginPath(); x.moveTo(lx+dx,hz); x.lineTo(lx+dx,top); x.lineTo(lx+dx+lw*.19,top-H*.07); x.lineTo(lx+dx+lw*.38,top); x.lineTo(lx+dx+lw*.38,hz); x.stroke(); } }
    v3water(x,P,hz,cnv,.5);
    /* overnight batch 2026-12-01 (ChatGPT: "the water resembles a solid grid floor ... grid lines could bend slightly with ripples; some could
       become faint or disappear beneath surface disturbances"): still the lake's grid, but each cross line ripples and breaks into pieces,
       fainter far away; the lines running out to the horizon bend gently */
    { const rg=v3rng(318); x.lineWidth=1; for(let i=1;i<14;i++){ const u=i/14, y=hz+(H-hz)*Math.pow(u,1.6), amp=H*.0015*(1+u*4), ph=rg()*6; x.strokeStyle='rgba(58,240,255,'+(.08+u*.14)+')'; x.beginPath(); let on=true, X=0;
        while(X<W){ const seg=W*(.05+rg()*.18); if(on){ x.moveTo(X,y+Math.sin(X*.012+ph)*amp); for(let xx=X;xx<=Math.min(W,X+seg);xx+=W*.01) x.lineTo(xx,y+Math.sin(xx*.012+ph)*amp); } X+=on?seg:W*(.01+rg()*.04); on=!on; } x.stroke(); }
      x.strokeStyle='rgba(58,240,255,.16)'; for(let i=-10;i<=10;i++){ x.beginPath(); for(let k=0;k<=12;k++){ const v=k/12, y=hz+(H-hz)*v, xx=W/2+i*W*(.02+.1*v)+Math.sin(v*7+i)*W*.004*v; k?x.lineTo(xx,y):x.moveTo(xx,y); } x.stroke(); } } },
  live(P,t,hz,sun){ waMore('circuit','live',null,P,hz,t); if(!S.settings.effects) return; const neon=['#3af0ff','#ff3ab8','#b8ff3a'];
    /* neon reflections: short shimmering dashes of each sign's colour on the water under it, only close to the towers (overnight 2026-12-01, ChatGPT: pink and cyan lights should influence nearby water, no screen-wide glow) */
    { const cols=['#3af0ff','#ff3ab8','#b8ff3a','#ffd03a']; for(let j=0;j<7;j++){ const rx=W*(.12+j*.13), c=cols[j%4]; g.fillStyle=v3rgba(c,1); for(let i=0;i<7;i++){ const y=hz+H*(.006+i*i*.0035), w2=W*(.008+.006*Math.sin(t*2.3+i*1.7+j)), a=(.35-i*.045)*(.6+.4*Math.sin(t*3.1+i*2+j*1.3)); if(a<=.01) continue; g.globalAlpha=a; g.fillRect(rx-w2/2+Math.sin(t*1.4+i+j)*W*.004,y,w2,1.4); } } g.globalAlpha=1; }
    for(let i=0;i<4;i++){ const q=((t*(.08+i*.02)+i*.25)%1), x=W*(-.05+q*1.1)*(i%2?1:-1)+(i%2?0:W), y=hz*(.45+i*.1); g.fillStyle=neon[i%3]; g.fillRect(x,y,6,2); v3glow(g,x+3,y+1,10,'rgba(255,255,255,.8)',.25); }
    for(let i=0;i<3;i++){ const on=Math.sin(t*(3+i)+i*2)>-.3; if(!on) continue; const x=W*(.15+i*.3), y=hz-H*(.12+i*.03); g.fillStyle=neon[i]; g.globalAlpha=.85; g.fillRect(x,y,W*.04,H*.008); g.globalAlpha=1; v3glow(g,x+W*.02,y,H*.04,'rgba(255,120,220,.6)',.25); } },
  fore(){ /* the two neon arcs cut off at the right edge are gone (Claude's review) */ },
};
WA_MORE.circuit={
    live(x,P,hz,t){ if(!S.settings.effects) return; const neon=['#3af0ff','#ff3ab8','#b8ff3a'];
      for(let i=0;i<14;i++){ const cx=W*((i*.0731+.03)%1), sp=.25+(i%4)*.08, q=((t*sp+i*.37)%1), y0=q*hz*1.1; for(let j=0;j<6;j++){ const y=y0-j*H*.018; if(y<0||y>hz) continue; g.fillStyle=v3rgba(neon[i%3],(1-j/6)*.5); g.fillRect(cx,y,2,H*.008); } }
      { const a=t*.35, cx=W*.3+Math.cos(a)*W*.08, cy=hz*.45+Math.sin(a*1.3)*hz*.06; for(let i=0;i<5;i++){ const dx=cx+(i-2)*H*.025, dy=cy+Math.abs(i-2)*H*.01; g.fillStyle='#1a1a2a'; g.fillRect(dx-3,dy-1,6,2); g.fillStyle=(Math.sin(t*5+i)>0)?'#ff4060':'#40ff80'; g.fillRect(dx-.8,dy+1,1.6,1.6); } }
      /* the screen-wide glitch every 31 s (neon bars and a white wash over everything) is gone (director, 2026-12-01: "a giant flash ... covers the entire screen that needs to be removed");
         the water's moment is now a neon hologram koi: a rooftop projector beams it up over the skyline, it flickers on, swims a short arc for 4 s and fades (a Feel call) */
      { const q=t%31; if(q<4){ const e=q/4, a=Math.min(1,q/.4,(4-q)/.6)*(Math.sin(t*37)>-.85?1:.45), L=W*.075, cx=W*(.52+e*.16), cy=hz*(.34+Math.sin(e*Math.PI*2)*.05), dir=Math.cos(e*Math.PI*2)*.12, px=W*.6, py=hz-H*.02;
        g.save(); g.globalCompositeOperation='lighter';
        g.fillStyle=v3rgba('#3af0ff',.07*a); g.beginPath(); g.moveTo(px-W*.004,py); g.lineTo(cx-L*.4,cy+L*.18); g.lineTo(cx+L*.4,cy+L*.18); g.lineTo(px+W*.004,py); g.closePath(); g.fill(); /* the projector's beam */
        g.translate(cx,cy); g.rotate(dir); const body=()=>{ g.beginPath(); g.moveTo(L*.5,0); g.quadraticCurveTo(L*.25,-L*.22,-L*.2,-L*.12); g.quadraticCurveTo(-L*.36,-L*.04,-L*.42,0); g.quadraticCurveTo(-L*.36,L*.04,-L*.2,L*.12); g.quadraticCurveTo(L*.25,L*.22,L*.5,0); g.closePath(); };
        const sw=Math.sin(t*6)*L*.06; g.fillStyle=v3rgba('#3af0ff',.32*a); body(); g.fill();
        g.fillStyle=v3rgba('#ff3ab8',.4*a); g.beginPath(); g.moveTo(-L*.4,0); g.lineTo(-L*.62,-L*.16+sw); g.lineTo(-L*.56,0); g.lineTo(-L*.62,L*.16+sw); g.closePath(); g.fill(); /* the tail, swishing */
        g.strokeStyle=v3rgba('#9afcff',.9*a); g.lineWidth=Math.max(1.5,H*.0025); body(); g.stroke(); g.beginPath(); g.moveTo(L*.05,-L*.17); g.quadraticCurveTo(-L*.05,-L*.3,-L*.15,-L*.13); g.stroke(); /* the dorsal fin */
        g.fillStyle=v3rgba('#ffffff',.9*a); g.beginPath(); g.arc(L*.33,-L*.04,Math.max(1.5,L*.025),0,7); g.fill();
        g.fillStyle=v3rgba('#3af0ff',.18*a); for(let k=-4;k<=4;k++) g.fillRect(-L*.45,k*L*.045,L*.95,1); /* scan lines */
        g.restore(); v3glow(g,cx,cy,L*.8,v3rgba('#3af0ff',.6),.35*a); } } } };
wx3SkyLayer('circuit'); /* weather in the sky (aurora, rainbow, overcast ...); it was missing on the newer waters until 2026-11-30 */
wx3WaterLayer('circuit'); /* weather on the water (rain rings, storm chop, the rainbow's reflection); missing here until 2026-11-30 */
