// =====================================================================
// STARFALL LAKE: THE STAR OBSERVATORY (overnight, 2026-11-23; its own design, MAP_THEMES › Starfall: astrolabes, constellation maps, Art
// Nouveau celestial posters, floating islands). A small round observatory of moonstone on a floating island of rock that drifts above the
// starry water: a domed roof (a faceted crystal dome, a silver dome with its slit open, or a dome grown over with star-blossoms) with a
// gold finial, a moon-shaped door, a frieze of tiny constellations; under the deck the island tapers to a point with crystals hanging from
// it and glowing roots. Parts: walls, dome, door, telescope, star lantern, seat.
// =====================================================================
const SO = {
  geo(o){ const C=BH.cab(o,{h:1,ratio:1.4}), wh=C.wh, x0=Math.max(HF.x0(),0)+W*.008, w=Math.min(wh*1.5,o.pw*.4), x1=x0+w; return {x0,x1,vx:x0,w,wh,wallTop:C.wallTop,mid:(x0+x1)/2,dt:C.wallTop-w*.48}; },
  /* the walls (director, 2026-12-01: "its buildings looks bland and boring"; the shared stone wall laid grey mortar): pale moonstone blocks
     shaded round at both sides, a deep indigo band of gold constellations under the dome, gold pilasters, a violet plinth, a glowing round
     window and a star-blossom vine climbing the far side */
  walls(o,g,kind,c){ const q=o.x, y=o.dockY, top=g.wallTop, wh=y-top, x0=g.x0, w=g.w, x1=g.x1, gold='#e8c46a', stone=mix(mix('#d4c4f2',c,.35),'#0a1020',o.night*.22) /* moonstone keeps a soft glow at night: half the usual night shade */;
    HK.rect(o,x0,top,w,wh,v3rgba(stone,1));
    q.save(); q.beginPath(); q.rect(x0,top,w,wh); q.clip();
      const ch=H*.014; q.strokeStyle=v3rgba(HK.dk(stone,.16),1); q.lineWidth=Math.max(.8,H*.0012); q.beginPath();
      for(let yy=top+H*.024,row=0;yy<y;yy+=ch,row++){ q.moveTo(x0,yy); q.lineTo(x1,yy); for(let X=x0+(row%2?w*.09:w*.2);X<x1;X+=w*.22){ q.moveTo(X,yy); q.lineTo(X,Math.min(y,yy+ch)); } } q.stroke();
      for(let i=0;i<10;i++){ const u=i/10, a=Math.pow(Math.abs(u-.45)/.55,2)*.3; q.fillStyle=v3rgba('#1a1040',a); q.fillRect(x0+w*u,top,w/10+1,wh); } /* round: darker toward both sides */
      q.fillStyle=v3rgba('#ffffff',.12*HK.lit(o)+.04); q.fillRect(x0+w*.3,top,w*.12,wh); /* a soft shine down the front */
    q.restore();
    HK.rect(o,x0,y-H*.01,w,H*.01,'#6a4fa8'); HK.rect(o,x0,y-H*.01,w,1.2,v3rgba(gold,.8)); /* a violet plinth with a gold line */
    const bt=top, bh=H*.022; HK.rect(o,x0,bt,w,bh,'#2a2270'); HK.rect(o,x0,bt+bh-1.2,w,1.2,gold); HK.rect(o,x0,bt,w,1.2,gold);
    { const n=Math.max(5,Math.round(w/(W*.009))), pts=[]; for(let k=0;k<n;k++) pts.push([x0+w*(k+.5)/n,bt+bh*(.3+((k*5)%3)*.2)]);
      q.strokeStyle=v3rgba('#f6dc8a',.6); q.lineWidth=.8; q.beginPath(); for(let k=0;k<n-1;k++){ if(k%3===2) continue; q.moveTo(pts[k][0],pts[k][1]); q.lineTo(pts[k+1][0],pts[k+1][1]); } q.stroke();
      for(const [sx,sy] of pts){ q.fillStyle=v3rgba('#fff2b8',.95); q.beginPath(); q.arc(sx,sy,Math.max(1.2,H*.0022),0,7); q.fill(); } } /* gold constellations on indigo */
    for(const e of [x0,x1-W*.004]){ HK.rect(o,e,top,W*.004,wh,gold); HK.rect(o,e,top,1,wh,v3rgba('#ffffff',.35)); } /* gold pilasters */
    { const dr=x0+W*.032, wr=Math.min(w*.13,wh*.17), wx=Math.max(dr+wr+W*.006,x0+w*.68), wy=top+bh+(wh-bh)*.42; if(wx+wr<x1-W*.008){
      const gl=q.createRadialGradient(wx,wy,0,wx,wy,wr*2.4); gl.addColorStop(0,'rgba(255,214,150,.35)'); gl.addColorStop(1,'rgba(255,214,150,0)'); q.fillStyle=gl; q.beginPath(); q.arc(wx,wy,wr*2.4,0,7); q.fill();
      q.fillStyle='rgba(255,226,170,.92)'; q.beginPath(); q.arc(wx,wy,wr,0,7); q.fill(); q.strokeStyle=HK.n(o,gold); q.lineWidth=Math.max(1.5,wr*.22); q.beginPath(); q.arc(wx,wy,wr,0,7); q.stroke();
      q.strokeStyle=v3rgba('#8a6a3a',.7); q.lineWidth=1; q.beginPath(); q.moveTo(wx-wr,wy); q.lineTo(wx+wr,wy); q.moveTo(wx,wy-wr); q.lineTo(wx,wy+wr); q.stroke(); } } /* a round window, lit from inside */
    { const vx=x1-W*.006; q.strokeStyle=HK.n(o,'#3f8a6e'); q.lineWidth=Math.max(1.2,H*.0018); q.beginPath(); q.moveTo(vx,y); for(let k=1;k<=8;k++){ q.lineTo(vx-Math.sin(k*1.4)*W*.004,y-wh*.95*k/8); } q.stroke();
      for(let k=0;k<9;k++){ const fy=y-wh*(.1+k*.1), fx=vx-Math.sin((k+.5)*1.4)*W*.004+(k%2?-1:1)*W*.003; q.fillStyle=HK.n(o,'#4fa07e'); q.beginPath(); q.ellipse(fx,fy,W*.0028,H*.0024,k%2?.6:-.6,0,7); q.fill();
        if(k%2===0){ q.fillStyle=k%4?'rgba(255,190,235,.95)':'rgba(255,248,255,.95)'; for(let p=0;p<5;p++){ q.beginPath(); q.arc(fx+Math.cos(p*1.256)*H*.003,fy+Math.sin(p*1.256)*H*.003,H*.0022,0,7); q.fill(); } q.fillStyle='rgba(255,226,140,1)'; q.beginPath(); q.arc(fx,fy,H*.0014,0,7); q.fill(); } } } /* a star-blossom vine */
    },
  /* the dome: faceted crystal, silver with its slit open and the telescope tube showing, or grown over with star-blossoms; a gold finial */
  dome(o,g,kind,c){ const q=o.x, lit=HK.lit(o), r=g.w*.5+W*.006, cx=g.mid, base=g.wallTop+H*.002;
    q.fillStyle=HK.n(o,kind===0?v3rgba(c,.85):kind===2?mix('#4a7a5a',c,.25):c); q.beginPath(); q.ellipse(cx,base,r,base-g.dt,0,Math.PI,0); q.closePath(); q.fill(); q.save(); q.clip();
    if(kind===0){ q.strokeStyle=v3rgba('#ffffff',.45); q.lineWidth=1; q.beginPath(); for(let k=1;k<6;k++){ const a=Math.PI*k/6; q.moveTo(cx,g.dt); q.lineTo(cx-Math.cos(a)*r,base); } q.moveTo(cx-r,base-(base-g.dt)*.45); q.lineTo(cx+r,base-(base-g.dt)*.45); q.stroke(); q.fillStyle=v3rgba('#ffffff',.25*lit+.1); q.beginPath(); q.ellipse(cx-r*.35,g.dt+(base-g.dt)*.35,r*.15,(base-g.dt)*.25,-.5,0,7); q.fill(); } /* crystal facets and a shine */
    if(kind===1){ q.fillStyle=HK.n(o,'#1a1440'); q.fillRect(cx+r*.08,g.dt-2,r*.18,base-g.dt+2); q.strokeStyle=HK.n(o,HK.dk(c,.25)); q.lineWidth=1; q.beginPath(); for(let k=1;k<5;k++){ q.moveTo(cx-r+2*r*k/5,base); q.quadraticCurveTo(cx-r+2*r*k/5,g.dt+(base-g.dt)*.2,cx,g.dt); } q.stroke(); } /* silver ribs, the open slit */
    if(kind===2){ for(let k=0;k<26;k++){ const a=Math.PI+Math.PI*((k*.381)%1), rr=r*(.4+((k*.618)%1)*.6), px=cx+Math.cos(a)*rr, py=base+Math.sin(a)*(base-g.dt)*rr/r; q.fillStyle=HK.n(o,k%3?'#f8c8e8':'#fff8ff'); for(let p=0;p<5;p++){ q.beginPath(); q.arc(px+Math.cos(p*1.256)*H*.004,py+Math.sin(p*1.256)*H*.004,H*.0028,0,7); q.fill(); } q.fillStyle=HK.n(o,'#f0d080'); q.beginPath(); q.arc(px,py,H*.0016,0,7); q.fill(); } } /* star-blossoms over it */
    q.restore(); if(kind===1){ HK.line(o,[cx+r*.17,g.dt+(base-g.dt)*.3,cx+r*.62,g.dt-H*.02],'#c8c8d8',Math.max(3,H*.007)); } /* the telescope tube through the slit */
    HK.line(o,[cx,g.dt,cx,g.dt-H*.022],'#f0d080',2); q.fillStyle=HK.n(o,'#f0d080'); q.beginPath(); for(let p=0;p<10;p++){ const a=-Math.PI/2+p*Math.PI/5, rr=p%2?H*.003:H*.007; q.lineTo(cx+Math.cos(a)*rr,g.dt-H*.026+Math.sin(a)*rr); } q.closePath(); q.fill(); /* a gold star finial */
    HK.rect(o,g.x0-W*.004,base-H*.003,g.w+W*.008,H*.006,'#c8c8d8');
    o.top=Math.min(o.top==null?o.dockY-H*.23:o.top,g.dt-H*.05); o.low=Math.max(o.low==null?-1e9:o.low,base); },
  /* a moon-shaped door: an arched opening with a crescent window */
  door(o,g,s,c){ const q=o.x, y=o.dockY, dx=g.x0+W*.012, dw=W*.02, dh=(y-g.wallTop)*.72, top=y-dh; q.fillStyle=HK.n(o,s===2?'#1a1440':c); q.beginPath(); q.moveTo(dx,y); q.lineTo(dx,top+dw/2); q.arc(dx+dw/2,top+dw/2,dw/2,Math.PI,0); q.lineTo(dx+dw,y); q.closePath(); q.fill();
    if(s===0){ q.fillStyle=HK.n(o,'#f0d080'); q.beginPath(); q.arc(dx+dw/2,top+dw*.6,dw*.22,0,7); q.fill(); q.fillStyle=HK.n(o,c); q.beginPath(); q.arc(dx+dw/2+dw*.1,top+dw*.55,dw*.2,0,7); q.fill(); } /* a crescent window */
    if(s===1) for(let k=0;k<3;k++) HK.circ(o,dx+dw/2,top+dw*.6+k*dh*.25,1.5,'#f0d080'); /* studded with stars */
    if(s===2) for(let k=0;k<5;k++) HK.line(o,[dx+dw*(k+.5)/5,top+dw*.3,dx+dw*(k+.5)/5,y],v3rgba('#b88aff',.8),1); /* a curtain of crystal beads */ },
  /* the floating island under the deck: a rock cone tapering to a point, crystals hanging, glowing roots, star-blossoms along its rim */
  /* the island (overnight batch 2026-12-01, director and ChatGPT: "a floating island that looks like an actual fragment of land suspended in the
     sky"; it read as a dark wedge with a white slab on top and big identical spikes): an uneven top edge, layered rock that tapers unevenly to a
     rounded tip off centre, cracks and glowing mineral seams, small crystal clusters growing out of it, broken chunks drifting under it and hanging roots */
  ground(o){ const y=o.dockY, q=o.x, N=c0=>HK.n(o,c0), x0=HF.x0()-W*.012, xe=o.pw+W*.014, top=y+HK.fh()-H*.002, wd=xe-x0, mx=x0+wd*.6, tip=top+H*.21, r=v3rng(1414);
    /* the island's outline (architecture note, 2026-12-01: "the top surface looks too thin relative to the large angular underside. The
       pointed rock shapes do not form a convincing continuous landmass"): a thick top that bulges out a little at both ends, then a broad,
       lumpy, uneven underside, deepest off-centre, blunt rather than a cone */
    const UND=[[0,.0],[-.012,.03],[.0,.06],[.07,.085],[.16,.105],[.27,.13],[.38,.165],[.47,.2],[.55,.21],[.62,.19],[.71,.15],[.8,.12],[.88,.095],[.95,.06],[1.012,.035],[1,0]];
    const pts=UND.map(([u,d],i)=>[x0+wd*u+(i%3-1)*W*.002,top+H*d]) /* mapped once (Codex DL-05) */, body=p=>{ p.moveTo(pts[0][0],pts[0][1]); for(let i=1;i<pts.length-1;i++){ const mxp=(pts[i][0]+pts[i+1][0])/2, myp=(pts[i][1]+pts[i+1][1])/2; p.quadraticCurveTo(pts[i][0],pts[i][1],mxp,myp); } p.lineTo(pts[pts.length-1][0],pts[pts.length-1][1]); p.closePath(); };
    // drifting broken chunks first (behind the island)
    for(const [fx,dy,s] of [[.42,.235,.012],[.66,.255,.008],[.52,.29,.006]]){ const cx=x0+wd*fx, cy=top+H*dy, sz=H*s; HK.poly(o,[cx-sz,cy-sz*.3,cx-sz*.2,cy-sz,cx+sz*.9,cy-sz*.5,cx+sz*.6,cy+sz*.8,cx-sz*.5,cy+sz*.6],N('#5a3f92')); HK.line(o,[cx-sz*.2,cy-sz,cx+sz*.9,cy-sz*.5],v3rgba('#e0c8ff',.7),1); HK.poly(o,[cx+sz*.1,cy+sz*.6,cx+sz*.3,cy+sz*2.2,cx+sz*.55,cy+sz*.7],v3rgba('#7ae0ff',.85)); }
    /* a soft glow under the island, cyan and violet, as if the crystals light the air (director, 2026-12-01: the island was "way too dull and grey") */
    { const gx=x0+wd*.55, gy=top+H*.2, gr=wd*.5, gl=q.createRadialGradient(gx,gy,0,gx,gy,gr); gl.addColorStop(0,'rgba(150,120,255,.28)'); gl.addColorStop(.5,'rgba(110,220,255,.1)'); gl.addColorStop(1,'rgba(110,220,255,0)'); q.fillStyle=gl; q.beginPath(); q.ellipse(gx,gy,gr,gr*.55,0,0,7); q.fill(); }
    q.fillStyle=N('#4a3480'); q.beginPath(); body(q); q.fill();
    q.save(); q.beginPath(); body(q); q.clip();
      // layered strata, curving down with the island, lighter toward the lit top: amethyst and indigo rather than grey
      const bands=['#a888e0','#8e6cd0','#7656bc','#6246a6','#523a92','#44307e'];
      for(let k=0;k<bands.length;k++){ const by=top+H*(.012+k*.03); q.fillStyle=N(bands[k]); q.beginPath(); q.moveTo(x0-W*.02,by); for(let i=0;i<=10;i++){ const xx=x0-W*.02+(wd+W*.04)*i/10; q.lineTo(xx,by+Math.sin(i*1.3+k*2.1)*H*.004+H*.012*Math.sin(i/10*Math.PI)); } q.lineTo(xe+W*.02,tip+H*.05); q.lineTo(x0-W*.02,tip+H*.05); q.closePath(); q.fill(); }
      // a thick cap of dark soil under the floor, so the island has a real top and the observatory stands in it: its foot wavy where it meets the rock, a few roots running down
      { const sb=X=>top+H*(.034+.006*Math.sin(X*.05)+.004*Math.sin(X*.13)); q.fillStyle=N('#5a3a62'); q.beginPath(); q.moveTo(x0-W*.02,top-2); for(let X=x0-W*.02;X<=xe+W*.02;X+=4) q.lineTo(X,sb(X)); q.lineTo(xe+W*.02,top-2); q.closePath(); q.fill();
        q.fillStyle=N('#74507a'); q.fillRect(x0-W*.02,top,wd+W*.04,H*.008); q.strokeStyle=N('#3e2a48'); q.lineWidth=Math.max(1,H*.0016); q.beginPath(); for(let i=0;i<9;i++){ const X=x0+wd*(.06+i*.11), Y=sb(X); q.moveTo(X,Y-H*.006); q.quadraticCurveTo(X+W*.004,Y+H*.01,X-W*.002,Y+H*.022); } q.stroke(); }
      // cracks and glowing mineral seams
      q.strokeStyle=N('#2e2058'); q.lineWidth=Math.max(1,H*.0016); q.beginPath(); for(let i=0;i<5;i++){ let cx=x0+wd*(.15+i*.17), cy=top+H*(.03+r()*.02); q.moveTo(cx,cy); for(let s=0;s<4;s++){ cx+=(r()-.5)*W*.01; cy+=H*(.012+r()*.012); q.lineTo(cx,cy); } } q.stroke();
      { const seam=(sx,sy)=>{ q.moveTo(sx,sy); q.quadraticCurveTo(sx+W*.012,sy+H*.006,sx+W*.022,sy-H*.002); }, S=[[.12,.05,'#ff9ae0'],[.28,.06,'#9ae8ff'],[.4,.11,'#ff9ae0'],[.48,.085,'#9ae8ff'],[.62,.07,'#c8a0ff'],[.68,.11,'#9ae8ff'],[.8,.06,'#ff9ae0']];
        for(const [w2,a] of [[Math.max(4,H*.006),.18],[Math.max(1.2,H*.0018),.9]]){ q.lineWidth=w2; for(const [fx,fy,col] of S){ q.strokeStyle=v3rgba(col,a); q.beginPath(); seam(x0+wd*fx,top+H*fy); q.stroke(); } } } /* glowing mineral seams, pink, cyan and lilac, each with a soft halo */
      // rim light on the upper edge and the sunward side
      q.strokeStyle=v3rgba('#e0d0ff',.55); q.lineWidth=Math.max(1,H*.002); q.beginPath(); q.moveTo(xe-W*.002,top+H*.004); q.quadraticCurveTo(xe+W*.004,top+H*.026,xe-W*.006,top+H*.05); q.stroke();
    q.restore();
    q.strokeStyle=v3rgba(N('#1e1238'),.4); q.lineWidth=Math.max(1,H*.0014); q.beginPath(); body(q); q.stroke(); /* a faint dark edge, so the island stands clear of the purple water behind it (director, 2026-12-01: the outline was "too obvious") */
    q.save(); q.beginPath(); body(q); q.clip(); q.strokeStyle=v3rgba('#c8a8ff',.14); q.lineWidth=Math.max(2,H*.005); q.beginPath(); body(q); q.stroke(); q.restore(); /* and a soft lilac glow just inside it */
    // small crystal clusters growing out of the underside (different sizes and angles, never a row of identical spikes)
    for(const [fx,fy,l,a,col] of [[.3,.105,.028,-.25,'#b88aff'],[.47,.15,.04,.12,'#7ae0ff'],[.55,.18,.022,-.1,'#b88aff'],[.72,.12,.03,.3,'#7ae0ff'],[.62,.165,.016,.0,'#d0b0ff'] /* inside the new outline (Codex DL-02) */]){ const cx=x0+wd*fx, cy=top+H*fy, L2=H*l*1.35;
      { const gl=q.createRadialGradient(cx,cy+L2*.5,0,cx,cy+L2*.5,L2*1.2); gl.addColorStop(0,v3rgba(col,.35)); gl.addColorStop(1,v3rgba(col,0)); q.fillStyle=gl; q.beginPath(); q.arc(cx,cy+L2*.5,L2*1.2,0,7); q.fill(); } /* each cluster glows */
      for(let j=0;j<3;j++){ const aj=a+(j-1)*.35, len=L2*(j===1?1:.6), wb=W*(j===1?.0045:.003); const ex=cx+Math.sin(aj)*len, ey=cy+Math.cos(aj)*len; HK.poly(o,[cx-wb,cy,ex,ey,cx+wb,cy],v3rgba(col,.88)); HK.line(o,[cx-wb*.3,cy,ex,ey],v3rgba('#ffffff',.45),1); } }
    // roots hanging from the top edge, a little glow at their ends
    q.strokeStyle=N('#4a3a30'); q.lineWidth=Math.max(1,H*.0015); q.beginPath(); for(const [fx,len] of [[.06,.06],[.12,.09],[.9,.05],[.96,.07]]){ const rx=x0+wd*fx; q.moveTo(rx,top+H*.008); q.quadraticCurveTo(rx+W*.006,top+H*len*.6,rx-W*.002,top+H*len); } q.stroke();
    q.fillStyle=v3rgba('#9ae8ff',.6); for(const [fx,len] of [[.12,.09],[.96,.07]]){ q.beginPath(); q.arc(x0+wd*fx-W*.002,top+H*len,Math.max(1,H*.002),0,7); q.fill(); } },
  /* a grassy lip along the island's top, over the edge of the moonstone floor, so the floor sits in the island instead of on it */
  lip(o){ const q=o.x, x0=HF.x0()-W*.012, xe=o.pw+W*.014, top=o.dockY+HK.fh()-H*.002, r=v3rng(1415); q.fillStyle=HK.n(o,'#3f9a86'); q.beginPath(); q.moveTo(x0,top+H*.004);
    for(let i=0;i<=26;i++){ const xx=x0+(xe-x0)*i/26; q.lineTo(xx,top-H*(.003+r()*.006)); q.lineTo(xx+(xe-x0)/52,top+H*.002); } q.lineTo(xe,top+H*.006); q.closePath(); q.fill();
    q.fillStyle=HK.n(o,'#6fd8b4'); q.beginPath(); for(let i=0;i<14;i++){ const xx=x0+(xe-x0)*(i+.5)/14; q.moveTo(xx,top); q.lineTo(xx+W*.002,top-H*(.006+r()*.005)); q.lineTo(xx+W*.004,top); } q.fill();
    const fl=['rgba(255,170,230,.95)','rgba(150,235,255,.95)','rgba(255,232,150,.95)']; for(let i=0;i<11;i++){ const xx=x0+(xe-x0)*(i+.3+r()*.4)/11, yy=top-H*(.004+r()*.004); q.fillStyle=fl[i%3]; q.beginPath(); q.arc(xx,yy,Math.max(1.2,H*.0022),0,7); q.fill(); } } /* luminous moss with tiny glowing flowers, not plain green grass */
};
