// =====================================================================
// STONEBROOK RIVER: THE MILL HOUSE. Redrawn 2026-12-01 from the director's architecture note (phase 2): one stone building that stands on
// its own river wall. The house is a storey and a half (a full ground floor, the loft in the roof with the hoist dormer), wider than it is
// tall, its door and windows sized to the angler. It stands on a quay of dressed stone that runs in from the bank off the left edge and
// carries the walkway; the mill race runs out under the house through a real arch in that wall (voussoirs, a shaded vault, water inside).
// Steps go down the quay's end to the river. No piles, no patch of grass: the masonry meets the water and sinks into it.
// Parts: walls, roof, dormer, chimney, door, windows, seat.
// =====================================================================
const MH = {
  geo(o){ const sc=HF.sc(), C=BH.cab(o,{h:1.45,ratio:1.7}), wh=C.wh, x0=Math.max(C.x0,Math.max(HF.x0(),0)-W*.004), x1=Math.min(C.x1-W*.03,x0+wh*2), roofTop=C.wallTop-(x1-x0)*.36;
    return {x0,x1,vx:Math.max(x0,0),wallTop:C.wallTop,roofTop,wh,mid:(x0+x1)/2,a:84*sc}; },
  /* the end of the quay and of its steps */
  qx(o){ return o.pw+W*.004; },
  /* the walls: stone with long-and-short quoins at the corners and the eaves' shadow under the roof */
  walls(o,g,kind,c){ const y=o.dockY, q=o.x; BH.walls(o,{x0:g.x0,x1:g.x1,wallTop:g.wallTop,vx:g.x0},kind,c);
    const qc=HK.lt(mix('#c8c0ae',c,.3),.04); for(const [e,side] of [[g.x0,1],[g.x1,-1]]) for(let yy=g.wallTop,k=0;yy<y;yy+=H*.017,k++){ const w=W*(k%2?.009:.014); HK.rect(o,side>0?e:e-w,yy,w,H*.016,qc); HK.rect(o,side>0?e:e-w,yy+H*.016-1,w,1,HK.dk(qc,.3)); }
    const es=q.createLinearGradient(0,g.wallTop,0,g.wallTop+H*.03); es.addColorStop(0,'rgba(10,10,20,.35)'); es.addColorStop(1,'rgba(10,10,20,0)'); q.fillStyle=es; q.fillRect(g.x0,g.wallTop,g.x1-g.x0,H*.03); },
  /* a plank door under a round stone head, sized to the angler (about 1.06 of his height, 0.44 wide), strap hinges and a ring */
  door(o,g,c){ const y=o.dockY, dw=g.a*.44, dh=g.a*1.06, dx=g.vx+W*.014, sw=Math.max(3,W*.004), st=HK.lt(mix('#c8c0ae',HK.dk(c,0),.0),.02), dk=HK.dk(c,.32);
    HK.rect(o,dx-sw,y-dh+dw/2,dw+sw*2,dh-dw/2,st); HK.ell(o,dx+dw/2,y-dh+dw/2,dw/2+sw,dw/2+sw,st); for(let k=0;k<7;k++){ const a=Math.PI+k/6*Math.PI; HK.line(o,[dx+dw/2+Math.cos(a)*dw/2,y-dh+dw/2+Math.sin(a)*dw/2,dx+dw/2+Math.cos(a)*(dw/2+sw),y-dh+dw/2+Math.sin(a)*(dw/2+sw)],HK.dk(st,.3),.8); }
    HK.rect(o,dx,y-dh+dw/2,dw,dh-dw/2,c); HK.ell(o,dx+dw/2,y-dh+dw/2,dw/2,dw/2,c); const q=o.x; q.save(); q.beginPath(); q.rect(dx,y-dh,dw,dh); q.clip(); for(let i=1;i<4;i++) HK.line(o,[dx+dw*i/4,y-dh,dx+dw*i/4,y],dk,.9); q.restore();
    for(const f of [.32,.78]) HK.rect(o,dx+1,y-dh*(1-f),dw*.62,Math.max(2,H*.004),'#2e2a28'); HK.circ(o,dx+dw*.8,y-dh*.45,Math.max(1.6,H*.003),'#c8a050'); HK.rect(o,dx-sw,y-H*.004,dw+sw*2,H*.004,HK.dk(st,.2)); },
  /* two casement windows sized to the angler, each under a flat arch of wedge stones on a stone sill; the glass is one rectangle so the
     whole pane lights up at night (Codex ARCH-08: a round head stayed dark); the first is returned as the home's light */
  windows(o,g,c){ const w=g.x1-g.x0, ww=Math.min(g.a*.34,w*.15) /* a narrow phone wall keeps a pier of stone between them */, wh=ww*1.35, y=o.dockY, wy=y-g.a*.98, doorR=g.vx+W*.014+g.a*.44+Math.max(3,W*.004)+Math.max(6,W*.008), gap=Math.max(8,ww*.6), xA=Math.max(g.x0+w*.4,doorR), xB=Math.max(g.x0+w*.64,xA+ww+gap), xs=xB+ww+Math.max(8,W*.008)<=g.x1?[xA,xB]:doorR+ww+6<=g.x1?[Math.max(doorR,(doorR+g.x1-ww)/2)]:[] /* the right margin covers the trim (Codex DL-03); no room for even one, no window */ /* never over the door (director, 2026-12-01, iPhone: "door blocked by windows"): they start past the door's surround, and a wall too narrow for two keeps one */, st=mix('#d0c8b6','#bab2a2',.3), out=[], lh=Math.max(4,g.a*.08);
    for(const wx of xs){ HK.rect(o,wx-3,wy-3,ww+6,wh+3,HK.dk(st,.1)); HK.rect(o,wx,wy,ww,wh,'#2a3440'); HK.rect(o,wx+ww/2-.7,wy,1.4,wh,c); HK.rect(o,wx,wy+wh*.5,ww,1.4,c); HK.rect(o,wx+1,wy+1,ww*.3,wh*.45,'rgba(255,255,255,.07)');
      for(let k=0;k<5;k++){ const a=wx-4+(ww+8)*k/5, b=wx-4+(ww+8)*(k+1)/5, sp=(k-2)*1.2; HK.poly(o,[a+sp-.6,wy-3-lh,b+sp+.6,wy-3-lh,b,wy-3,a,wy-3],k===2?HK.lt(st,.08):k%2?st:HK.dk(st,.06)); HK.line(o,[a,wy-3,a+sp-.6,wy-3-lh],HK.dk(st,.35),.8); }
      HK.rect(o,wx-5,wy+wh,ww+10,Math.max(3,H*.005),HK.lt(st,.06)); HK.rect(o,wx-5,wy+wh+Math.max(3,H*.005),ww+10,1,'rgba(0,0,0,.25)');
      out.push({x:wx+ww/2,y:wy+wh/2,r:.1,a:.5,small:1,win:[ww,wh]}); }
    if(out[1]) o.lights.push(out[1]); return out[0]; },
  /* the steep roof's near slope above the wall, eaves overhanging */
  roof(o,g,kind,c){ BH.roof(o,{x0:g.x0,x1:g.x1,vx:g.vx,wallTop:g.wallTop,roofTop:g.roofTop},kind,c); },
  /* the loft dormer rising from the roof: a hoist beam with a pulley and a sack on its rope, a dormer window, or a pigeon loft */
  dormer(o,g,s,c,wallK,wallC,roofK,roofC){ const q=o.x, dw=(g.x1-g.x0)*.26, dx=g.mid-dw/2+(g.x1-g.x0)*.12, top=g.roofTop+(g.wallTop-g.roofTop)*.18, bot=g.wallTop+H*.004, ov=W*.006;
    q.save(); q.beginPath(); q.rect(dx,top,dw,bot-top); q.clip(); BH.walls(o,{x0:dx,x1:dx+dw,wallTop:top,vx:dx},wallK,wallC); q.restore();
    HK.poly(o,[dx-ov,top+H*.004,dx+dw/2,top-dw*.42,dx+dw+ov,top+H*.004,dx+dw+ov,top+H*.012,dx+dw/2,top-dw*.42+H*.008,dx-ov,top+H*.012],roofC); /* its gable roof */
    const ow=dw*.5, ox=dx+dw/2-ow/2, oy=top+(bot-top)*.2, oh=(bot-top)*.66;
    if(s===0){ HK.rect(o,ox,oy,ow,oh,'#1a1410'); for(let i=1;i<3;i++) HK.line(o,[ox+ow*i/3,oy,ox+ow*i/3,oy+oh],c,1); const by=top-dw*.1; HK.rect(o,dx+dw/2-2,by,dw*.95,Math.max(3,H*.005),c); HK.circ(o,dx+dw*1.38,by+H*.006,Math.max(2,H*.004),'#3a3a40'); const ry=g.wallTop+(o.dockY-g.wallTop)*.12, sx=dx+dw*1.38, sk='#a8845a'; HK.line(o,[sx,by+H*.008,sx,ry],'#c8a878',1.2); { q.fillStyle=HK.n(o,sk); q.beginPath(); q.moveTo(sx-W*.002,ry+H*.004); q.bezierCurveTo(sx-W*.009,ry+H*.012,sx-W*.008,ry+H*.03,sx-W*.005,ry+H*.032); q.lineTo(sx+W*.005,ry+H*.032); q.bezierCurveTo(sx+W*.008,ry+H*.03,sx+W*.009,ry+H*.012,sx+W*.002,ry+H*.004); q.closePath(); q.fill(); HK.line(o,[sx-W*.004,ry+H*.016,sx+W*.004,ry+H*.015],HK.dk(sk,.25),1); HK.line(o,[sx-W*.005,ry+H*.024,sx+W*.005,ry+H*.023],HK.dk(sk,.25),1); HK.rect(o,sx-W*.0028,ry+H*.002,W*.0056,H*.003,'#6a4a2e'); } } /* the loft's loading door, the hoist beam, its pulley, a flour sack on the rope */
    if(s===1){ HK.rect(o,ox-2,oy-2,ow+4,oh+4,c); HK.rect(o,ox,oy,ow,oh,'#2a3440'); HK.line(o,[ox+ow/2,oy,ox+ow/2,oy+oh],c,1.2); HK.line(o,[ox,oy+oh/2,ox+ow,oy+oh/2],c,1.2); o.lights.push({x:ox+ow/2,y:oy+oh/2,r:.08,a:.45,small:1,win:[ow,oh]}); }
    if(s===2){ for(let k=0;k<3;k++){ const hx=dx+dw*(.18+k*.3); HK.rect(o,hx-W*.003,oy+oh*.4,W*.006,oh*.4,'#1a1410'); HK.rect(o,hx-W*.005,oy+oh*.8,W*.01,2,c); } HK.circ(o,dx+dw*.7,top-H*.004,H*.004,'#d8d8dc'); HK.circ(o,dx+dw*.76,top-H*.006,H*.003,'#d8d8dc'); } /* pigeon holes with two doves on the ridge */
    o.top=Math.min(o.top==null?o.dockY-H*.23:o.top,top-dw*.5); },
  chimney(o,g,kind,c){ BH.chimney(o,{x1:g.x0+W*.055,roofTop:g.roofTop+H*.01,wallTop:g.wallTop},kind,c); },
  chimTop(g,kind){ return BH.chimTop({x1:g.x0+W*.055,roofTop:g.roofTop+H*.01},kind); },
  /* the quay: dressed stone from the bank (off the left edge) to the steps, down to the water and sinking into it; the race arch under the
     house; steps down the quay's end; ferns in the joints */
  ground(o){ const x=o.x, y=o.dockY, wl=o.wl, x0=HF.x0(), N=c0=>HK.n(o,c0), lit=HK.lit(o), r=v3rng(41), g=MH.geo(o), xq=MH.qx(o), top=y+HK.th(), sink=wl+H*.07, rh=H*.013;
    const sx0=xq, sx1=Math.min(xq+W*.034,HF.pw()*1.14-2) /* inside the stored picture's right edge (Codex DL-01) */, ns=5, stepY=k=>top+(wl-top)*k/ns; /* the steps: a stone flight down the quay's end to the water */
    const ax=g.mid-(g.x1-g.x0)*.04, hw=(g.x1-g.x0)*.24, spr=wl-H*.006, rt=Math.max(4,H*.016), rise=Math.max(H*.02,Math.min(hw,spr-(top+HK.fh()-HK.th())-rt-2)), R=(hw*hw+rise*rise)/(2*rise), cy=spr-rise+R, aL=Math.atan2(spr-cy,-hw), aR=Math.atan2(spr-cy,hw);
    const archP=(p,dd,k)=>{ p.moveTo(ax-hw*k,sink+2); p.lineTo(ax-hw*k,spr+dd); p.arc(ax,cy+dd,R*k,aL,aR,false); p.lineTo(ax+hw*k,sink+2); p.closePath(); };
    /* 1. the masonry body, quay and steps in one outline with the arch cut through */
    x.save(); x.beginPath(); x.moveTo(x0,top); x.lineTo(sx0,top); for(let k=0;k<ns;k++){ const xx=sx0+(sx1-sx0)*(k+1)/ns; x.lineTo(sx0+(sx1-sx0)*k/ns+(k?0:0),stepY(k)); x.lineTo(xx,stepY(k)); } x.lineTo(sx1,sink); x.lineTo(x0,sink); x.closePath(); archP(x,0,1); x.fillStyle=N('#8e887c'); x.fill('evenodd'); x.clip('evenodd');
    for(let yy=top,row=0;yy<sink;yy+=rh,row++){ const low=clamp((yy-(wl-H*.03))/(H*.03),0,1); for(let X=x0-(row%2)*W*.007;X<sx1;){ const sw=W*(.01+r()*.012), k=r(); x.fillStyle=N(mix(['#b4ab98','#a8a090','#9a9284','#c0b8a6'][Math.floor(k*4)],'#3a4438',low*.7)); x.fillRect(X+.7,yy+.7,sw-1.4,rh-1.4); X+=sw; } }
    const mg=x.createLinearGradient(0,wl-H*.022,0,wl); mg.addColorStop(0,'rgba(60,90,50,0)'); mg.addColorStop(.6,v3rgba(N('#3e5a30'),.5)); mg.addColorStop(1,v3rgba(N('#1e2a22'),.85)); x.fillStyle=mg; x.fillRect(x0,wl-H*.022,sx1-x0,H*.022); /* wet stone and weed at the waterline */
    for(let k=0;k<ns;k++){ const a=sx0+(sx1-sx0)*k/ns; HK.rect(o,a,stepY(k),sx1-a,1.4,v3rgba('#ffffff',.3*lit)); HK.rect(o,a,stepY(k)+1.4,sx1-a,1,'rgba(0,0,0,.2)'); } /* the treads catch the light */
    x.restore();
    /* 2. the race arch: a shaded vault (the wall is thick), the race running out with a bright lip, a ring of wedge stones */
    x.save(); x.beginPath(); archP(x,0,1); x.clip(); const ig=x.createLinearGradient(0,spr-rise,0,wl); ig.addColorStop(0,N('#141618')); ig.addColorStop(1,N('#1e2a2c')); x.fillStyle=ig; x.fillRect(ax-hw,spr-rise-2,hw*2,sink-spr+rise+4);
      const wg=x.createLinearGradient(0,wl-H*.004,0,sink); wg.addColorStop(0,N('#3a6064')); wg.addColorStop(1,N('#1a2e32')); x.fillStyle=wg; x.fillRect(ax-hw,wl-H*.004,hw*2,sink-wl+H*.004); HK.rect(o,ax-hw,wl-H*.004,hw*2,1.5,v3rgba('#e8f4f0',.35*lit+.1));
      x.strokeStyle=v3rgba('#e8f4f0',.25*lit+.08); x.lineWidth=1; x.beginPath(); for(let k=0;k<3;k++){ const yy=wl+H*(.004+k*.006); x.moveTo(ax-hw*.8,yy); x.quadraticCurveTo(ax,yy+H*.003,ax+hw*.8,yy); } x.stroke();
      x.beginPath(); x.rect(ax-hw-2,spr-rise-2,hw*2+4,sink-spr+rise+4); archP(x,H*.014,.94); x.fillStyle=N('#5e5a54'); x.fill('evenodd'); x.restore();
    { const m=11; for(let k=0;k<m;k++){ const a0=aL+(aR-aL)*k/m, a1=aL+(aR-aL)*(k+1)/m, key=k===(m-1)/2, ext=key?rt*.3:0; x.fillStyle=N(key?'#d0c8b6':k%2?'#c4bca8':'#b2aa98'); x.beginPath(); x.moveTo(ax+Math.cos(a0)*R,cy+Math.sin(a0)*R); x.lineTo(ax+Math.cos(a0)*(R+rt+ext),cy+Math.sin(a0)*(R+rt+ext)); x.lineTo(ax+Math.cos(a1)*(R+rt+ext),cy+Math.sin(a1)*(R+rt+ext)); x.lineTo(ax+Math.cos(a1)*R,cy+Math.sin(a1)*R); x.closePath(); x.fill(); x.strokeStyle=N('#6a6458'); x.lineWidth=.8; x.stroke(); } }
    /* 3. a mooring ring, ferns and moss growing from the joints, the water's contact line, and the stone sinking into the river */
    HK.circ(o,xq-W*.012,top+(wl-top)*.45,Math.max(2.5,H*.005),'#3a3632'); HK.circ(o,xq-W*.012,top+(wl-top)*.45,Math.max(1.4,H*.003),N('#8e887c'));
    for(const [fx,fy] of [[.06,.55],[.78,.35],[.93,.7]]){ const X=x0+(xq-x0)*fx, Y=top+(wl-top)*fy; x.strokeStyle=N('#4a7a3a'); x.lineWidth=1.1; x.beginPath(); for(let k=-3;k<=3;k++){ x.moveTo(X,Y); x.quadraticCurveTo(X+k*H*.004,Y-H*.012,X+k*H*.007,Y-H*.004); } x.stroke(); }
    /* under the surface the stone itself fades away (the river is green and not very clear: gone within a short depth), then what is
       left takes the water's colour; never a coloured box laid over it (Codex ARCH-09) */
    { const P=o.P, wc=v3rgba(mix(P.wTop||'#5a9aa4',P.wMid||'#3a6a7a',.5),1); x.save(); x.beginPath(); x.rect(x0-2,wl,sx1-x0+4,sink-wl+6); x.clip();
      x.globalCompositeOperation='source-atop'; x.fillStyle=wc; x.globalAlpha=.55; x.fillRect(x0-2,wl,sx1-x0+4,sink-wl+6); x.globalAlpha=1;
      x.globalCompositeOperation='destination-out'; const fg=x.createLinearGradient(0,wl,0,sink); fg.addColorStop(0,'rgba(0,0,0,.15)'); fg.addColorStop(.55,'rgba(0,0,0,.8)'); fg.addColorStop(1,'rgba(0,0,0,1)'); x.fillStyle=fg; x.fillRect(x0-2,wl,sx1-x0+4,sink-wl+6); x.restore(); }
    HK.rect(o,x0,wl-1,sx1-x0,1.5,v3rgba('#e8f4f0',.3*lit+.05));
    o.posts.push({x:sx1-W*.012,w:W*.024}); /* the live contact line and wake where the river runs past the foot of the steps */ },
  /* the walkway: a coping of flagstones along the quay, its front edge rounded and lit, a shadow under its lip; moss on it here and there */
  coping(o){ const x0=HF.x0(), x1=MH.qx(o), y=o.dockY, th=HK.th(), fh=HK.fh(), lit=HK.lit(o), r=v3rng(53);
    HK.rect(o,x0,y,x1-x0,th,'#c8c0ae'); HK.rect(o,x0,y,x1-x0,1.4,v3rgba('#ffffff',.35*lit)); for(let X=x0+W*.02;X<x1;X+=W*(.024+r()*.014)) HK.line(o,[X,y+1,X,y+th],'#8a8478',.9);
    HK.rect(o,x0,y+th,x1-x0+W*.003,fh-th,'#a8a090'); HK.rect(o,x0,y+th,x1-x0+W*.003,1,v3rgba('#ffffff',.25*lit)); HK.rect(o,x0,y+fh,x1-x0+W*.003,Math.max(2,H*.004),'rgba(10,10,20,.3)');
    for(let i=0;i<5;i++){ const X=x0+(x1-x0)*(.15+r()*.8); HK.ell(o,X,y+th+(fh-th)*.5,W*.006,H*.0025,'#5a7a3a'); } }
};
