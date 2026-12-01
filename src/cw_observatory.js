// =====================================================================
// STARFALL LAKE: THE STAR OBSERVATORY (overnight, 2026-11-23; its own design, MAP_THEMES › Starfall: astrolabes, constellation maps, Art
// Nouveau celestial posters, floating islands). A small round observatory of moonstone on a floating island of rock that drifts above the
// starry water: a domed roof (a faceted crystal dome, a silver dome with its slit open, or a dome grown over with star-blossoms) with a
// gold finial, a moon-shaped door, a frieze of tiny constellations; under the deck the island tapers to a point with crystals hanging from
// it and glowing roots. Parts: walls, dome, door, telescope, star lantern, seat.
// =====================================================================
const SO = {
  geo(o){ const C=BH.cab(o,{h:1,ratio:1.4}), wh=C.wh, x0=Math.max(HF.x0(),0)+W*.008, w=Math.min(wh*1.5,o.pw*.4), x1=x0+w; return {x0,x1,vx:x0,w,wh,wallTop:C.wallTop,mid:(x0+x1)/2,dt:C.wallTop-w*.48}; },
  walls(o,g,kind,c){ const q=o.x, y=o.dockY; BH.walls(o,{x0:g.x0,x1:g.x1,vx:g.x0,wallTop:g.wallTop},['stone','plaster','glass'][kind],c);
    HK.rect(o,g.x0,g.wallTop,g.w,H*.012,HK.dk(c,.15)); q.fillStyle=HK.n(o,'#f0d080'); for(let k=0;k<7;k++){ const sx=g.x0+g.w*(k+.5)/7, sy=g.wallTop+H*.006+((k*3)%2)*H*.002; q.beginPath(); q.arc(sx,sy,1.4,0,7); q.fill(); if(k<6){ q.strokeStyle=v3rgba('#f0d080',.5); q.lineWidth=.6; q.beginPath(); q.moveTo(sx,sy); q.lineTo(g.x0+g.w*(k+1.5)/7,g.wallTop+H*.006+(((k+1)*3)%2)*H*.002); q.stroke(); } } /* a frieze of tiny constellations */
    for(const e of [g.x0,g.x1-W*.005]) HK.rect(o,e,g.wallTop,W*.005,y-g.wallTop,HK.lt(c,.15)); },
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
    for(const [fx,dy,s] of [[.42,.235,.012],[.66,.255,.008],[.52,.29,.006]]){ const cx=x0+wd*fx, cy=top+H*dy, sz=H*s; HK.poly(o,[cx-sz,cy-sz*.3,cx-sz*.2,cy-sz,cx+sz*.9,cy-sz*.5,cx+sz*.6,cy+sz*.8,cx-sz*.5,cy+sz*.6],N('#3a2e4c')); HK.line(o,[cx-sz*.2,cy-sz,cx+sz*.9,cy-sz*.5],v3rgba('#b8a8e0',.45),1); }
    q.fillStyle=N('#3a2d4c'); q.beginPath(); body(q); q.fill();
    q.save(); q.beginPath(); body(q); q.clip();
      // layered strata, curving down with the island, lighter toward the lit top
      const bands=['#5e4f76','#544468','#4a3c5e','#433655','#3c304d','#352a45'];
      for(let k=0;k<bands.length;k++){ const by=top+H*(.012+k*.03); q.fillStyle=N(bands[k]); q.beginPath(); q.moveTo(x0-W*.02,by); for(let i=0;i<=10;i++){ const xx=x0-W*.02+(wd+W*.04)*i/10; q.lineTo(xx,by+Math.sin(i*1.3+k*2.1)*H*.004+H*.012*Math.sin(i/10*Math.PI)); } q.lineTo(xe+W*.02,tip+H*.05); q.lineTo(x0-W*.02,tip+H*.05); q.closePath(); q.fill(); }
      // a thick cap of dark soil under the floor, so the island has a real top and the observatory stands in it: its foot wavy where it meets the rock, a few roots running down
      { const sb=X=>top+H*(.034+.006*Math.sin(X*.05)+.004*Math.sin(X*.13)); q.fillStyle=N('#4a3a3a'); q.beginPath(); q.moveTo(x0-W*.02,top-2); for(let X=x0-W*.02;X<=xe+W*.02;X+=4) q.lineTo(X,sb(X)); q.lineTo(xe+W*.02,top-2); q.closePath(); q.fill();
        q.fillStyle=N('#5a4846'); q.fillRect(x0-W*.02,top,wd+W*.04,H*.008); q.strokeStyle=N('#3a2c2c'); q.lineWidth=Math.max(1,H*.0016); q.beginPath(); for(let i=0;i<9;i++){ const X=x0+wd*(.06+i*.11), Y=sb(X); q.moveTo(X,Y-H*.006); q.quadraticCurveTo(X+W*.004,Y+H*.01,X-W*.002,Y+H*.022); } q.stroke(); }
      // cracks and glowing mineral seams
      q.strokeStyle=N('#261d34'); q.lineWidth=Math.max(1,H*.0016); q.beginPath(); for(let i=0;i<5;i++){ let cx=x0+wd*(.15+i*.17), cy=top+H*(.03+r()*.02); q.moveTo(cx,cy); for(let s=0;s<4;s++){ cx+=(r()-.5)*W*.01; cy+=H*(.012+r()*.012); q.lineTo(cx,cy); } } q.stroke();
      q.strokeStyle=v3rgba('#9ae8ff',.55); q.lineWidth=Math.max(.8,H*.0012); q.beginPath(); for(let i=0;i<3;i++){ const sx=x0+wd*(.28+i*.2), sy=top+H*(.06+i*.025); q.moveTo(sx,sy); q.quadraticCurveTo(sx+W*.012,sy+H*.006,sx+W*.022,sy-H*.002); } q.stroke();
      // rim light on the upper edge and the sunward side
      q.strokeStyle=v3rgba('#c8b8f0',.35); q.lineWidth=Math.max(1,H*.002); q.beginPath(); q.moveTo(xe-W*.002,top+H*.004); q.quadraticCurveTo(xe+W*.004,top+H*.026,xe-W*.006,top+H*.05); q.stroke();
    q.restore();
    // small crystal clusters growing out of the underside (different sizes and angles, never a row of identical spikes)
    for(const [fx,fy,l,a,col] of [[.3,.105,.028,-.25,'#b88aff'],[.47,.15,.04,.12,'#7ae0ff'],[.55,.18,.022,-.1,'#b88aff'],[.72,.12,.03,.3,'#7ae0ff'],[.62,.165,.016,.0,'#d0b0ff'] /* inside the new outline (Codex DL-02) */]){ const cx=x0+wd*fx, cy=top+H*fy, L2=H*l;
      for(let j=0;j<3;j++){ const aj=a+(j-1)*.35, len=L2*(j===1?1:.6), wb=W*(j===1?.0045:.003); const ex=cx+Math.sin(aj)*len, ey=cy+Math.cos(aj)*len; HK.poly(o,[cx-wb,cy,ex,ey,cx+wb,cy],v3rgba(col,.88)); HK.line(o,[cx-wb*.3,cy,ex,ey],v3rgba('#ffffff',.45),1); } }
    // roots hanging from the top edge, a little glow at their ends
    q.strokeStyle=N('#4a3a30'); q.lineWidth=Math.max(1,H*.0015); q.beginPath(); for(const [fx,len] of [[.06,.06],[.12,.09],[.9,.05],[.96,.07]]){ const rx=x0+wd*fx; q.moveTo(rx,top+H*.008); q.quadraticCurveTo(rx+W*.006,top+H*len*.6,rx-W*.002,top+H*len); } q.stroke();
    q.fillStyle=v3rgba('#9ae8ff',.6); for(const [fx,len] of [[.12,.09],[.96,.07]]){ q.beginPath(); q.arc(x0+wd*fx-W*.002,top+H*len,Math.max(1,H*.002),0,7); q.fill(); } },
  /* a grassy lip along the island's top, over the edge of the moonstone floor, so the floor sits in the island instead of on it */
  lip(o){ const q=o.x, x0=HF.x0()-W*.012, xe=o.pw+W*.014, top=o.dockY+HK.fh()-H*.002, r=v3rng(1415); q.fillStyle=HK.n(o,'#5a7a5a'); q.beginPath(); q.moveTo(x0,top+H*.004);
    for(let i=0;i<=26;i++){ const xx=x0+(xe-x0)*i/26; q.lineTo(xx,top-H*(.003+r()*.006)); q.lineTo(xx+(xe-x0)/52,top+H*.002); } q.lineTo(xe,top+H*.006); q.closePath(); q.fill();
    q.fillStyle=HK.n(o,'#7a9a6e'); q.beginPath(); for(let i=0;i<14;i++){ const xx=x0+(xe-x0)*(i+.5)/14; q.moveTo(xx,top); q.lineTo(xx+W*.002,top-H*(.006+r()*.005)); q.lineTo(xx+W*.004,top); } q.fill(); }
};
