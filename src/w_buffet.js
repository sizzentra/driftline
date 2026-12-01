// =====================================================================
// The Buffet: its whole scene in one file (Clean Scenes 5, 2026-11-22): the scene, then its extra life and its own moment
// (WA_MORE). Its colours (WA_PAL) and the newer waters' shared drawing helpers stay in cn_waterart.js.
// =====================================================================
V3SCENES.buffet={
  land(x,P,hz,cnv){
    // mashed potato mountains with gravy running down
    /* overnight batch 2026-12-01 (ChatGPT: "large flat brown canopies ... their silhouettes need to be more distinctive"; the goal is
       "immediate recognition"): lumpy mashed potato with swirl marks, and gravy pooled on top running down in rounded drips of different
       lengths, glossy, instead of a flat brown cap with a zigzag edge */
    for(const [cx,w,h,sd] of [[.2,.2,.16,1],[.52,.24,.2,2],[.85,.18,.13,3]]){ const rb=v3rng(400+sd), pot=mix('#fff4dc',P.farHaze,.2+P.night*.8), X0=W*(cx-w), X1=W*(cx+w), top=hz-H*h, sil=[];
      for(let k=0;k<=24;k++){ const u=k/24, base=Math.pow(Math.sin(u*Math.PI),.75)*H*h*1.02, bump=Math.sin(u*Math.PI*9+sd)*H*h*.025+(rb()-.5)*H*h*.02; sil.push([X0+(X1-X0)*u,hz+1-base-bump]); }
      const mound=()=>{ x.beginPath(); x.moveTo(X0,hz+1); for(let i=0;i<sil.length-1;i++){ const a=sil[i], b=sil[i+1]; x.quadraticCurveTo(a[0],a[1],(a[0]+b[0])/2,(a[1]+b[1])/2); } x.lineTo(X1,hz+1); x.closePath(); };
      x.fillStyle=pot; mound(); x.fill(); x.save(); mound(); x.clip();
      x.strokeStyle=v3rgba(mix(pot,'#c8a878',.6),.5); x.lineWidth=Math.max(1,H*.002); for(let i=0;i<6;i++){ const sx=W*(cx-w*.7+rb()*w*1.4), sy=hz-H*h*(.15+rb()*.5), r0=W*w*(.05+rb()*.06); x.beginPath(); x.arc(sx,sy,r0,Math.PI*1.1,Math.PI*1.9); x.stroke(); }
      const gv=mix('#8a4a1c',P.farHaze,P.night*.8), gy=top+H*h*.28, gx0=W*(cx-w*.42), gx1=W*(cx+w*.42), n=7; x.fillStyle=gv; x.beginPath(); x.moveTo(gx0,top-H*h*.2);
      for(let i=0;i<=n;i++){ const u=i/n, xx=gx0+(gx1-gx0)*u, len=H*h*(.06+rb()*.32)*(1-Math.abs(u-.5)*.9), dw=(gx1-gx0)/n*.32, ey=gy+Math.sin(u*Math.PI)*H*h*.06; x.lineTo(xx-dw,ey); x.lineTo(xx-dw,ey+len); x.arc(xx,ey+len,dw,Math.PI,0,true); x.lineTo(xx+dw,ey); }
      x.lineTo(gx1,top-H*h*.2); x.closePath(); x.fill();
      x.fillStyle=v3rgba('#ffffff',.3*(1-P.night)); x.beginPath(); x.ellipse(W*(cx-w*.12),gy-H*h*.08,W*w*.12,H*h*.04,-.15,0,7); x.fill(); x.fillStyle=v3rgba('#ffffff',.18*(1-P.night)); for(let i=0;i<3;i++){ x.beginPath(); x.ellipse(gx0+(gx1-gx0)*(.2+i*.3),gy+H*h*.1,W*w*.012,H*h*.03,0,0,7); x.fill(); }
      /* lit from the left and shaded on the right, inside the mound's own outline (Claude's review; Codex DL-R2-03: it was clipped to an older outline) */
      const sg=x.createLinearGradient(X0,0,X1,0); sg.addColorStop(0,'rgba(255,255,255,.18)'); sg.addColorStop(.45,'rgba(255,255,255,0)'); sg.addColorStop(1,'rgba(90,50,20,'+(.22+P.night*.1)+')'); x.fillStyle=sg; x.fillRect(X0,hz-H*h*1.4,X1-X0,H*h*1.4+2);
      x.restore(); }
    /* a pat of butter melting on the tallest */    { const bx=W*.52, by=hz-H*.2*1.02; x.fillStyle=mix('#f8e070',P.farHaze,P.night*.8); x.beginPath(); x.moveTo(bx-H*.014,by); x.lineTo(bx+H*.012,by-H*.004); x.lineTo(bx+H*.016,by+H*.008); x.lineTo(bx-H*.01,by+H*.012); x.closePath(); x.fill(); x.fillStyle=v3rgba(mix('#f8e070',P.farHaze,P.night*.8),.7); x.beginPath(); x.ellipse(bx+H*.004,by+H*.016,H*.012,H*.006,0,0,7); x.fill(); }
    // broccoli forest
    for(let i=1;i<10;i++){ /* from the second: the first stood right behind the gingerbread house, and its top looked planted on the roof (2026-11-30) */ const bx=W*(.05+i*.1), by=hz-H*.01, s=H*(.025+((i*7)%3)*.006); x.fillStyle=mix('#9ac868',P.front,P.night*.8); x.fillRect(bx-s*.15,by-s,s*.3,s); x.fillStyle=mix('#3a8a3a',P.front,P.night*.8); for(const [dx,dy] of [[-.5,-1],[.5,-1],[0,-1.4],[-.3,-1.6],[.3,-1.6]]){ x.beginPath(); x.arc(bx+dx*s,by+dy*s,s*.5,0,7); x.fill(); } }
    // a giant layer cake on the right shore
    { const cx=W*.72, cb=hz-H*.01, cw=H*.1; for(let k=0;k<3;k++){ x.fillStyle=k%2?mix('#f8e0e8',P.farHaze,P.night*.8):mix('#8a4a2a',P.farHaze,P.night*.8); x.fillRect(cx-cw*(1-k*.25)/2,cb-H*.02*(k+1),cw*(1-k*.25),H*.02); } x.fillStyle='#d8302a'; x.beginPath(); x.arc(cx,cb-H*.065,H*.008,0,7); x.fill(); }
    waMore('buffet','shore',x,P,hz); v3water(x,P,hz,cnv,.3); },
  live(P,t,hz,sun){ waMore('buffet','live',null,P,hz,t); v3glitter(P,t,hz,sun); if(!S.settings.effects) return;
    for(let i=0;i<6;i++){ const q=((t*.2+i*.17)%1), x=W*(.15+i*.14)+Math.sin(t+i)*6, y=hz+H*.02-q*H*.12; g.fillStyle='rgba(255,255,255,'+(.22*(1-q))+')'; g.beginPath(); g.arc(x,y,H*(.008+q*.015),0,7); g.fill(); } /* steam off the soup */
    const cols=['#ff5a8a','#5ac8ff','#ffd83a','#8aff6a','#c87aff']; for(let i=0;i<16;i++){ const per=7+(i%4), q=((t+i*1.3)%per)/per, x=W*((i*.173)%1), y=q*hz*.95; g.save(); g.translate(x,y); g.rotate(t*3+i); g.fillStyle=cols[i%5]; g.fillRect(-2.5,-.8,5,1.6); g.restore(); } },
fore(P,t){ /* the fork no longer stands in the soup (Claude's review): the corner is the rim of a dinner plate, the fork resting across it */ const N=c0=>mix(c0,P.top,P.night*.5); g.save(); g.fillStyle=N('#f4f2ee'); g.beginPath(); g.ellipse(W*1.04,H*1.02,W*.16,H*.16,0,Math.PI,Math.PI*1.5); g.lineTo(W*1.04,H*1.02); g.closePath(); g.fill(); g.strokeStyle=N('#5a7ad8'); g.lineWidth=H*.006; g.beginPath(); g.ellipse(W*1.04,H*1.02,W*.135,H*.135,0,Math.PI,Math.PI*1.5); g.stroke(); g.fillStyle=v3rgba('#000000',.12); g.beginPath(); g.ellipse(W*1.04,H*1.02,W*.16,H*.16,0,Math.PI,Math.PI*1.12); g.lineTo(W*1.04,H*1.02); g.closePath(); g.fill();    g.translate(W*.9,H*.93); g.rotate(-.95); g.fillStyle=N('#d8dce4'); g.fillRect(-H*.008,-H*.06,H*.016,H*.2); g.fillRect(-H*.022,-H*.075,H*.044,H*.018); for(let k=0;k<4;k++) g.fillRect(-H*.022+k*H*.012,-H*.13,H*.006,H*.058); g.fillStyle=v3rgba('#ffffff',.5); g.fillRect(-H*.006,-H*.05,H*.003,H*.18); g.restore(); }
};
WA_MORE.buffet={
    shore(x,P,hz){ const N=c0=>mix(c0,P.farHaze,.15+P.night*.5); x.fillStyle=N('#c8ccd8'); x.save(); x.translate(W*.56,hz-H*.16); x.rotate(.25); x.fillRect(-H*.004,0,H*.008,H*.08); for(let k=0;k<4;k++) x.fillRect(-H*.012+k*H*.008,-H*.03,H*.004,H*.032); x.fillRect(-H*.013,-H*.002,H*.026,H*.006); x.restore();
      const r=v3rng(5); x.fillStyle=N('#5aa83a'); for(let i=0;i<14;i++){ x.beginPath(); x.arc(W*(.3+r()*.6),hz-H*.004+r()*H*.006,H*.004,0,7); x.fill(); } },
    live(x,P,hz,t){ const FX=S.settings.effects, N=c0=>mix(c0,P.farHaze,P.night*.5);
      /* map standard (2026-11-21), life on the lake: a gummy bear rows a cracker across the far water, oars dipping, a little wake behind */
      { const per=96, q=(t%per)/per; if(q<.85){ const e=q/.85, rx=W*(1.06-e*1.12), ry=hz+H*.045+Math.sin(t*1.3)*H*.0015, s=H*.009, ro=Math.sin(t*2.2), M=c0=>mix(c0,P.wMid,.1+P.night*.5);
        g.fillStyle=M('#e0b060'); g.fillRect(rx-s*3,ry-s*.7,s*6,s*.9); g.fillStyle=M('#c89040'); for(let k=0;k<5;k++) g.fillRect(rx-s*2.4+k*s*1.2,ry-s*.45,1.2,1.2); /* the cracker, side on, with its holes */
        g.fillStyle=v3rgba(M('#ff4a5a'),.9); g.beginPath(); g.ellipse(rx,ry-s*1.9,s*1,s*1.25,0,0,7); g.fill(); g.beginPath(); g.arc(rx-s*.3,ry-s*3.5,s*.75,0,7); g.fill(); g.beginPath(); g.arc(rx-s*.05,ry-s*4.2,s*.28,0,7); g.fill(); /* body, head, ear */
        g.fillStyle='rgba(255,255,255,.4)'; g.beginPath(); g.ellipse(rx-s*.4,ry-s*2.3,s*.25,s*.5,-.3,0,7); g.fill(); g.fillStyle='#401018'; g.fillRect(rx-s*.85,ry-s*3.65,1.3,1.3);
        g.strokeStyle=M('#8a5a2a'); g.lineWidth=Math.max(1,s*.25); g.beginPath(); g.moveTo(rx-s*.4,ry-s*2); g.lineTo(rx+s*(1.6+ro*.9),ry+s*(.5-ro*.3)); g.stroke();
        if(FX){ g.strokeStyle=v3rgba(mix(P.wTop,'#ffffff',.5),.35); g.lineWidth=1; g.beginPath(); g.moveTo(rx+s*3.2,ry+s*.1); g.lineTo(rx+s*6,ry); g.moveTo(rx+s*3.2,ry+s*.3); g.lineTo(rx+s*6,ry+s*.6); g.stroke(); if(ro>.7) waRing(rx+s*2.2,ry+s*.3,s*.6,(ro-.7)/.3,.4); } } }
      { const jx=W*.9, jy=hz-H*.004, w=Math.sin(t*3.2)*.06; g.fillStyle=v3rgba(N('#e83a5a'),.85); g.beginPath(); g.ellipse(jx,jy-H*.02*(1-w),H*.03*(1+w),H*.02*(1-w),0,Math.PI,0); g.fill(); g.fillStyle='rgba(255,255,255,.35)'; g.beginPath(); g.ellipse(jx-H*.01,jy-H*.03*(1-w),H*.008,H*.004,-.3,0,7); g.fill(); }
      for(let i=0;i<3;i++){ const cx=W*.72+(i-1)*H*.02, cy=hz-H*.01-H*.07; g.fillStyle=N('#f4e8d0'); g.fillRect(cx-1,cy,2,H*.01); const fl=1+Math.sin(t*12+i*2)*.15; v3glow(g,cx,cy-H*.004,H*.014,'rgba(255,200,100,.9)',.35+P.night*.3); g.fillStyle='#ffd060'; g.beginPath(); g.ellipse(cx,cy-H*.004,H*.0025,H*.005*fl,0,0,7); g.fill(); }
      { const q=(t%33)/33; if(q<.2){ const e=q/.2, px=W*(.2+e*.2), py=e<.85?hz-H*.16*(1-Math.pow(e/.85,1.6))+H*.004:hz+H*.01, r=H*.02; if(e<.85){ g.save(); g.translate(px,py-r); g.rotate(e*14); g.fillStyle=N('#7a3a1a'); g.beginPath(); g.arc(0,0,r,0,7); g.fill(); g.fillStyle=N('#5a2a10'); g.beginPath(); g.arc(r*.3,r*.2,r*.3,0,7); g.arc(-r*.4,-r*.3,r*.22,0,7); g.fill(); g.restore(); } else if(FX){ const k=(e-.85)/.15; g.fillStyle=v3rgba(N('#9a5a24'),1-k); for(let i=0;i<6;i++){ const a=-Math.PI*(i+.5)/6; g.beginPath(); g.arc(px+Math.cos(a)*k*H*.04,py+Math.sin(a)*k*H*.03-k*k*H*.0,H*.004,0,7); g.fill(); } waRing(px,py,H*.008,k,.7); } } } } };
wx3SkyLayer('buffet'); /* weather in the sky (aurora, rainbow, overcast ...); it was missing on the newer waters until 2026-11-30 */
wx3WaterLayer('buffet'); /* weather on the water (rain rings, storm chop, the rainbow's reflection); missing here until 2026-11-30 */
