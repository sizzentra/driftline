// Aquarium mockups, round 2 (pictures only). ?v=pcT|pcD|phA|phB|phD
const V=new URLSearchParams(location.search).get('v')||'pcT';
const RC={Common:'#b9c3cc',Uncommon:'#6fd39a',Rare:'#6fb0ff',Epic:'#b98cff',Legendary:'#ffc95a',Mythic:'#ff7ad9'};
const nf=n=>n.toLocaleString('en-US'), K=n=>n>=1e6?(n/1e6).toFixed(1).replace(/\.0$/,'')+'M':n>=1e3?Math.round(n/1e3)+'K':n;
const I={feed:'<svg viewBox="0 0 24 24"><path d="M5 13c3-6 11-6 14 0"/><circle cx="9" cy="17" r="1.5"/><circle cx="15" cy="17" r="1.5"/><circle cx="12" cy="19.5" r="1.5"/></svg>',
 eye:'<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
 out:'<svg viewBox="0 0 24 24"><path d="M4 8h16v11a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1z"/><path d="M4 8l2-4h12l2 4M12 11v6M9 14l3 3 3-3"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>', lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="9" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
 check:'<svg viewBox="0 0 24 24"><path d="M5 12l4 4 10-10"/></svg>', pin:'<svg viewBox="0 0 24 24"><path d="M12 21s-6-6-6-11a6 6 0 0 1 12 0c0 5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/></svg>'};
const coin='<i class="coin"></i>';
const split=b=>{ const m=(b||'').match(/^(.*?)(?:\s*\((\w+) boost\))?$/); return {main:m[1],tier:m[2]||''}; };
const DEC=[['Kelp Patch','+3% fish buffs','fish','placed'],['Floating Duck','+4% aquarium income','inc','placed'],['Giant Shell','+4% aquarium income','inc','placed'],['Underwater Bonsai','+5% fish buffs','fish','owned'],['Starfish Family','+5% fish buffs','fish','owned'],['Old Anchor','+4% aquarium income','inc','sel'],['Coral Tree','+5% fish buffs','fish','owned'],['Giant Pizza Slice','+4% aquarium income','inc','locked']];
fetch('aqdata.json').then(r=>r.json()).then(D=>{
  const F=D.fish.map((f,i)=>Object.assign(f,{img:'aqm_f'+i+'.png'})).sort((a,b)=>b.inc-a.inc); const SEL=F[0].name;
  const rar=r=>`<span class="rar" style="--rc:${RC[r]}"><i></i>${r}</span>`;
  const acts=(sz)=>`<span class="acts ${sz||''}"><button class="ic feed" title="Feed (1 Nibble)">${I.feed}</button><button class="ic" title="Inspect">${I.eye}</button><button class="ic" title="Back to cooler">${I.out}</button></span>`;
  const row=(f,o={})=>{ const b=split(f.bon); return `<div class="row ${f.name===SEL?'sel':''} ${o.cls||''}"><div class="th" style="--rc:${RC[f.r]}"><img src="${f.img}"></div>
    <div class="nm"><b>${f.name}</b><span class="sub">${rar(f.r)}${o.w?`<span class="w">${f.w} lb</span>`:''}</span></div>
    <div class="bo"><span class="boost">${b.main}</span>${b.tier?`<span class="tier">${b.tier}</span>`:''}</div>
    <div class="in">${coin}${o.short?K(f.inc):nf(f.inc)}<small>/h</small></div>${acts(o.sm)}</div>`; };
  const feedBlock=(compact)=>`<div class="blk feed ${compact?'c':''}"><div class="bh"><span class="lbl">Feed all fish</span><span class="sel1">5× selected</span></div>
    <div class="amts">${['1×','5×','10×','20×','50×','100×'].map((t,i)=>`<button class="amt ${i==1?'on':''} ${i>=3?'dis':''}">${t}</button>`).join('')}</div>
    <div class="nibs">${[['Common',3],['Uncommon',1],['Rare',0],['Epic',0],['Legendary',0],['Mythic',0]].map(([r,n])=>`<span class="nib ${n?'':'off'}" style="--rc:${RC[r]}"><i></i>${n}</span>`).join('')}</div>
    <button class="btn teal wide">Feed fish <small>uses up to 5 Nibbles each</small></button><p class="note">Each fish eats Nibbles of its own rarity: more income, and every 10th a stronger boost.</p></div>`;
  const collectBlock=`<div class="blk col"><span class="lbl">Ready to collect</span><b class="big">${coin}61.9M</b><button class="btn gold wide">Collect</button><p class="note">Earns while you are away.</p></div>`;
  const boostBlock=`<div class="blk bst"><span class="lbl">Tank boosts</span><div class="bl">${[['XP','+21%'],['Rare fish chance','+11%'],['Shiny chance','+11%'],['Line tension','−13%'],['Fish temper','−14%'],['Trophy chance','+5%']].map(([k,v])=>`<div class="bli"><span>${k}</span><b>${v}</b></div>`).join('')}</div></div>`;
  const decoMini=`<div class="blk dm"><div class="bh"><span class="lbl">Decorations</span><span class="sel1">3 of 4 spots</span></div><div class="dms">${[0,1,2].map(i=>`<div class="dmi"><img src="aqm_d${i}.png"></div>`).join('')}<div class="dmi add">+</div></div></div>`;
  const tankHead=(sm)=>`<div class="thead ${sm||''}"><div><b class="ttl">Aquarium</b><span class="cap"><span class="bar"><i style="width:79%"></i></span>19 / 24 fish</span></div><div class="rate">${coin}959K<small>/h</small></div></div>`;
  const tank=(img,h,selPos)=>`<div class="tank" style="height:${h}px"><img src="${img}">${selPos?`<div class="ring" style="left:${selPos[0]}%;top:${selPos[1]}%;width:${selPos[2]}px;height:${selPos[3]}px"></div><div class="tag" style="left:${selPos[0]}%;top:calc(${selPos[1]}% - ${selPos[3]/2+18}px)">${SEL} · ${coin}124K/h</div>`:''}</div>`;
  const pchead=`<div class="pchead"><div class="grp res"><div class="hs"><small>LEVEL</small><b>40</b></div><div class="hs"><small>COINS</small><b>${coin}3.00B</b></div><div class="hs"><small>SCALES</small><b>19,974</b></div></div>
    <div class="grp nav">${['Quests','Map','Upgrades','Collection','Challenges','Customize','Prestige'].map(t=>`<span class="hb">${t}</span>`).join('')}</div>
    <div class="grp ctx"><span class="hb2">COOLER<b>5 / 175</b></span><span class="hb2 on">AQUARIUM<b>959K/h</b></span><span class="hb2">FISH LOG<b>9 / 1040</b></span><span class="hb2">BOUNTIES<b>3 here</b></span></div><span class="sp"></span><span class="hb ghost">Settings</span></div>`;
  const tabs=(on,sm)=>`<div class="tabs ${sm||''}"><span class="${on==0?'on':''}">Your tank <em>19</em></span><span class="${on==1?'on':''}">Decorate <em>8</em></span></div>`;
  const sortbar=(sm)=>`<div class="sortbar ${sm||''}"><span class="lbl">Sort</span>${['Income','Rarity','Newest','Species'].map((t,i)=>`<span class="srt ${i==0?'on':''}">${t}</span>`).join('')}</div>`;
  const dcard=([nm,fx,k,st],i,sm)=>`<div class="dc ${st} ${sm||''}"><div class="dimg"><img src="aqm_d${i}.png"></div><div class="dt"><b>${nm}</b><span class="dfx ${k}">${fx}</span></div>
    <div class="dst">${st=='placed'?`<span class="st on">${I.check}Placed</span>`:st=='sel'?`<span class="st pick">${I.pin}Choose a spot</span>`:st=='locked'?`<span class="st lk">${I.lock}${coin}12K</span>`:`<span class="st">Tap to place</span>`}</div></div>`;
  let H='';
  if(V==='pcT'){ document.body.className='pc';
    H=pchead+`<div class="page"><div class="lft"><button class="back">${I.back}Back to fishing</button>${tankHead()}${tank('aqm2_tank_pc.png',742,[90.5,37,250,190])}
      <div class="under">${collectBlock}${feedBlock()}${boostBlock}</div></div>
      <div class="rgt">${tabs(0)}${sortbar()}<div class="lhead"><span>Fish</span><span>Boost</span><span>Income</span><span></span></div><div class="list">${F.slice(0,13).map(f=>row(f,{w:1})).join('')}</div><div class="fade"></div></div></div>`; }
  if(V==='pcD'){ document.body.className='pc';
    H=pchead+`<div class="page"><div class="lft"><button class="back">${I.back}Back to fishing</button>${tankHead()}${tank('aqm2_tank_pc.png',742,null)}<div class="spot" style="left:63%;top:83%"><span>Place the Old Anchor here</span></div>
      <div class="under">${collectBlock}${feedBlock()}${boostBlock}</div></div>
      <div class="rgt">${tabs(1)}<div class="sortbar"><span class="lbl">Show</span>${['All','Income','Fish buffs','Showpiece'].map((t,i)=>`<span class="srt ${i==0?'on':''}">${t}</span>`).join('')}<span class="sp"></span><span class="hint">3 of 4 spots used</span></div>
        <div class="dlist">${DEC.map((d,i)=>dcard(d,i)).join('')}</div><div class="dprev"><img src="aqm_d5.png"><div><b>Old Anchor selected</b><p>+4% aquarium income for every fish. Tap a glowing spot in the tank to place it, or drag a placed decoration to move it.</p><button class="btn gold s">Place in the open spot</button> <button class="btn s" style="border:1px solid var(--line2)">Cancel</button></div></div><div class="dsum"><span class="lbl">From decorations</span><span class="chipn">+12% aquarium income</span><span class="chipn">+3% fish buffs</span></div></div></div>`; }
  if(V==='phA'){ document.body.className='ph';
    H=`<div class="phtop"><button class="pb">${I.back}</button>${tankHead('sm')}${tabs(0,'sm')}</div>
      <div class="phA"><div class="pl">${tank('aqm2_tank_phA.png',300,[37,32,120,78])}<div class="pbar"><div class="pcol"><small>Ready</small><b>${coin}61.9M</b></div><button class="btn gold">Collect</button><button class="btn teal">Feed <small>5×</small></button></div></div>
        <div class="pr">${sortbar('sm')}<div class="list sm">${F.slice(0,7).map(f=>row(f,{short:1,sm:'sm'})).join('')}</div></div></div>`; }
  if(V==='phB'){ document.body.className='ph';
    H=`<div class="phtop"><button class="pb">${I.back}</button>${tankHead('sm')}<div class="pcol inl"><small>Ready</small><b>${coin}61.9M</b></div><button class="btn gold s">Collect</button><button class="btn teal s">Feed 5×</button>${tabs(0,'sm')}</div>
      ${tank('aqm2_tank_phB.png',200,[36.5,38,110,66])}<div class="g2">${F.slice(0,4).map(f=>row(f,{short:1,sm:'sm',cls:'r2'})).join('')}</div>`; }
  if(V==='phD'){ document.body.className='ph';
    H=`<div class="phtop"><button class="pb">${I.back}</button>${tankHead('sm')}<span class="sp"></span>${tabs(1,'sm')}</div>
      <div style="position:relative">${tank('aqm2_tank_phD.png',175,null)}<div class="spot sm" style="left:63%;top:80%"><span>Place here</span></div></div>
      <div class="sortbar sm"><span class="srt on">All</span><span class="srt">Income</span><span class="srt">Fish buffs</span><span class="srt">Showpiece</span><span class="sp"></span><span class="hint">3 of 4 spots</span></div>
      <div class="dg">${DEC.map((d,i)=>dcard(d,i,'sm')).join('')}</div>`; }
  if(V==='phB3'||V==='phD3'){ document.body.className='ph';
    const dec=V==='phD3';
    H=`<div class="p3top"><button class="pb">${I.back}</button><b class="p3t">Aquarium</b><span class="p3s"><b>19</b>/24 fish</span><span class="p3s gold">${coin}959K<small>/h</small></span><span class="sp"></span>${tabs(dec?1:0,'sm')}</div>
      <div class="p3tank">${tank(dec?'aqm3_tank_phD2.png':'aqm3_tank_phB2.png',dec?200:236,dec?null:[89.6,28,0,0])}
        ${dec?`<div class="spot sm" style="left:58%;top:84%"><span>Place the Old Anchor here</span></div>`:`<div class="dock"><span class="dr"><small>Ready</small><b>${coin}61.9M</b></span><button class="btn gold s">Collect</button><button class="btn teal s">Feed <small>5×</small></button></div>`}</div>
      ${dec?`<div class="sortbar sm"><span class="srt on">All</span><span class="srt">Income</span><span class="srt">Fish buffs</span><span class="srt">Showpiece</span><span class="sp"></span><span class="hint">3 of 4 spots</span></div>
        <div class="dg3">${DEC.map((d,i)=>dcard(d,i,'sm')).join('')}</div>`
       :`<div class="p3list">${F.slice(0,6).map(f=>row(f,{short:1,sm:'sm',cls:'r3'})).join('')}<div class="fade"></div></div>`}`; }
  /* ---------- round 4 ---------- */
  const ghost=(x,y,w,img,lbl)=>`<div class="ghost" style="left:${x}%;top:${y}%;width:${w}px"><div class="glow"></div><img src="${img}"><span>${lbl}</span></div>`;
  const slots=(used,total)=>`<span class="slots" title="Decoration spots">${Array.from({length:total},(_,i)=>`<i class="${i<used?'u':''}"></i>`).join('')}<em>${used} of ${total} spots</em></span>`;
  const row4=(f,o={})=>{ const b=split(f.bon); return `<div class="r4 ${f.name===SEL?'sel':''} ${o.cls||''}"><div class="th" style="--rc:${RC[f.r]}"><img src="${f.img}"></div>
    <div class="nm"><b>${o.name||f.name}</b><span class="sub">${rar(f.r)}</span></div><div class="bo"><span class="boost">${o.boost||b.main}</span>${o.more?`<span class="tier">+${o.more} more · Inspect</span>`:b.tier?`<span class="tier">${b.tier} boost</span>`:''}</div>
    <div class="in">${coin}${o.inc||K(f.inc)}<small>/h</small></div><span class="acts4"><button class="ic feed ${o.nofeed?'dis':''}" title="Feed">${I.feed}</button><button class="ic" title="Inspect">${I.eye}</button></span></div>`; };
  const ptop=(dec,o={})=>`<div class="p4top"><button class="pb">${I.back}</button><b class="p3t">Aquarium</b><span class="p3s"><b>${o.n==null?19:o.n}</b>/24</span><span class="p3s gold">${coin}${o.rate||'959K'}<small>/h</small></span><span class="sp"></span>${tabs(dec?1:0,'sm')}</div>`;
  const tool=(o={})=>`<div class="p4tool"><span class="rdy ${o.zero?'zero':''}"><small>Ready</small><b>${coin}${o.ready||'61.9M'}</b></span><button class="btn gold s ${o.zero?'dis':''}">Collect</button><button class="btn teal s ${o.nonib?'dis':''}">Feed 5×<small>${o.nonib?'no Nibbles':'▾'}</small></button><span class="vsep"></span>${['Income','Rarity','Newest'].map((t,i)=>`<span class="srt ${i==0?'on':''}">${t}</span>`).join('')}</div>`;
  if(V==='phT4'){ document.body.className='ph';
    H=ptop(0)+`<div class="p3tank">${tank('aq4_ph.png',212,[87.8,22,0,0])}</div>`+tool()+`<div class="p4list">${F.slice(0,4).map(f=>row4(f)).join('')}<div class="fade"></div></div>`; }
  if(V==='phD4'){ document.body.className='ph';
    H=ptop(1)+`<div class="p3tank">${tank('aq4_ph.png',212,null)}${ghost(57,86,58,'aqm_d5.png','Old Anchor · tap to place')}</div>
      <div class="p4tool"><span class="srt on">All</span><span class="srt">Income</span><span class="srt">Fish buffs</span><span class="srt">Showpiece</span><span class="sp"></span>${slots(3,4)}</div>
      <div class="dg4">${DEC.map((d,i)=>dcard(d,i,'sm')).join('')}</div>`; }
  if(V==='phE4'){ document.body.className='ph edge';
    const L=F[0], long=Object.assign({},F[2],{name:'Venture Capital Cod'});
    H=`<div class="edgegrid">
      <div class="ec"><div class="et">Longest name, four boosts, huge income</div>${row4(F[3],{name:'Hieronymus Bosch Mudskipper',boost:'−14% fish temper',more:3,inc:'12.4M'})}</div>
      <div class="ec"><div class="et">Selected, while the list is scrolled</div>${row4(L)}</div>
      <div class="ec"><div class="et">No Nibbles for this fish's rarity</div>${row4(F[1],{nofeed:1})}</div>
      <div class="ec"><div class="et">Nothing to collect, no Nibbles</div>${tool({zero:1,ready:'0',nonib:1})}</div>
      <div class="ec wide"><div class="et">Empty tank</div><div class="p3tank">${tank('aq4_ph_empty.png',110,null)}<div class="emptymsg"><b>No fish on display yet</b><span>In the Cooler, tap <b>To aquarium</b> on a fish you want to keep.</span><button class="btn teal s">Open the Cooler</button></div></div></div>
      <div class="ec"><div class="et">All decoration spots used: the chosen one swaps</div><div class="dc sel sm" style="height:70px"><div class="dimg"><img src="aqm_d6.png"></div><div class="dt"><b>Coral Tree</b><span class="dfx fish">+5% fish buffs</span></div><div class="dst"><span class="st pick">${I.pin}Tap a decoration to swap</span></div></div></div>
      <div class="ec"><div class="et">Locked decoration</div>${dcard(DEC[7],7,'sm')}</div></div>`; }
  if(V==='pcT4'||V==='pcD4'){ document.body.className='pc';
    const dec=V==='pcD4';
    H=pchead+`<div class="page"><div class="lft"><button class="back">${I.back}Back to fishing</button>${tankHead()}<div class="p3tank">${tank('aq4_pc.png',742,dec?null:[27,24,0,0])}${dec?ghost(57,88,128,'aqm_d5.png','Old Anchor · click to place'):''}</div>
      <div class="under">${collectBlock}${feedBlock()}${boostBlock}</div></div>
      <div class="rgt">${tabs(dec?1:0)}${dec?`<div class="sortbar"><span class="lbl">Show</span>${['All','Income','Fish buffs','Showpiece'].map((t,i)=>`<span class="srt ${i==0?'on':''}">${t}</span>`).join('')}<span class="sp"></span>${slots(3,4)}</div>
        <div class="dlist">${DEC.map((d,i)=>dcard(d,i)).join('')}</div><div class="dprev4"><img src="aqm_d5.png"><div><b>Old Anchor</b><span>Click the lit spot in the tank, or drag it along the sand.</span></div><button class="btn s" style="border:1px solid var(--line2)">Cancel</button></div>
        <div class="dsum"><span class="lbl">From decorations</span><span class="chipn">+12% aquarium income</span><span class="chipn">+3% fish buffs</span></div>`
       :`${sortbar()}<div class="lhead"><span>Fish</span><span>Boost</span><span>Income</span><span></span></div><div class="list">${F.slice(0,13).map(f=>row(f,{w:1})).join('')}</div><div class="fade"></div>`}</div></div>`; }
  /* ---------- round 5 ---------- */
  const r5=(f,o={})=>{ const b=split(f.bon); return `<div class="r5 ${f.name===SEL?'sel':''}"><div class="th" style="--rc:${RC[f.r]}"><img src="${f.img}"></div>
    <div class="nm"><b>${o.name||f.name}</b><span class="sub">${rar(f.r)}<span class="w">${f.w} lb</span></span></div>
    <div class="bo"><span class="boost">${o.boost||b.main}</span><span class="tier">${o.more?`+${o.more} more boosts`:b.tier?b.tier+' boost':'&nbsp;'}</span></div>
    <div class="in">${coin}${o.inc||K(f.inc)}<small>/h</small></div><span class="acts5"><button class="ic feed ${o.nofeed?'dis':''}" aria-label="Feed">${I.feed}</button><button class="ic" aria-label="Inspect">${I.eye}</button></span></div>`; };
  const top5=dec=>`<div class="t5"><button class="pb">${I.back}</button><b class="p3t">Aquarium</b><span class="p3s"><b>19</b>/24</span><span class="p3s gold">${coin}959K<small>/h</small></span><span class="sp"></span>${tabs(dec?1:0,'sm')}</div>`;
  const tool5=`<div class="tl5"><div class="grpc"><span class="rdy"><small>Ready</small><b>${coin}61.9M</b></span><button class="btn gold s">Collect</button></div><div class="grpc"><button class="btn teal s">Feed</button><span class="seg5"><span>1×</span><span class="on">5×</span><span>10×</span></span><span class="nibmini">${[['Common',3],['Uncommon',1],['Rare',0]].map(([r,n])=>`<i style="--rc:${RC[r]}" class="${n?'':'off'}"></i>${n}`).join(' ')}</span></div><span class="sp"></span><span class="srtsel">Sort: <b>Income</b> ▾</span></div>`;
  const DEC5=DEC.map(d=>d[0]==='Old Anchor'?[d[0],d[1],d[2],'sel']:d);
  const feed5=`<div class="blk feed5"><div class="bh"><span class="lbl">Feed all fish</span><span class="cost">Uses up to <b>5 Nibbles</b> per fish</span></div>
    <div class="seg6">${['1×','5×','10×','20×','50×','100×'].map((t,i)=>`<button class="${i==1?'on':''} ${i>=3?'dis':''}">${t}</button>`).join('')}</div>
    <div class="nib6">${[['Common',3],['Uncommon',1],['Rare',0],['Epic',0],['Legendary',0],['Mythic',0]].map(([r,n])=>`<span class="${n?'':'off'}" style="--rc:${RC[r]}"><i></i><em>${r}</em><b>${n}</b></span>`).join('')}</div>
    <button class="btn teal wide">Feed fish</button></div>`;
  if(V==='phT5'){ document.body.className='ph p5'; H=top5(0)+`<div class="p3tank">${tank('aq5t_ph.png',186,[69,58,0,40])}</div>`+tool5+`<div class="l5">${F.slice(0,3).map(f=>r5(f)).join('')}<div class="peek"></div></div>`; }
  if(V==='phD5'){ document.body.className='ph p5'; H=top5(1)+`<div class="p3tank">${tank('aq5t_phD.png',186,null)}<span class="tagp" style="left:53.5%;top:64%">Old Anchor · tap to place it here</span></div>
    <div class="tl5"><span class="srt on">All</span><span class="srt">Income</span><span class="srt">Fish buffs</span><span class="srt">Showpiece</span><span class="sp"></span>${slots(3,4)}<button class="btn s ghostb">Cancel</button></div><div class="dg5">${DEC5.map((d,i)=>dcard(d,i,'sm')).join('')}</div>`; }
  if(V==='pcT5'||V==='pcD5'){ document.body.className='pc p5'; const dec=V==='pcD5';
    H=pchead+`<div class="page"><div class="lft"><button class="back">${I.back}Back to fishing</button>${tankHead()}<div class="p3tank">${tank(dec?'aq5t_pcD.png':'aq5t_pc.png',700,dec?null:[62.5,71,0,96])}${dec?`<span class="tagp" style="left:53.5%;top:78%">Old Anchor · click to place it here</span>`:''}</div>
      <div class="under5">${collectBlock}${feed5}</div></div>
      <div class="rgt">${tabs(dec?1:0)}${dec?`<div class="sortbar"><span class="lbl">Show</span>${['All','Income','Fish buffs','Showpiece'].map((t,i)=>`<span class="srt ${i==0?'on':''}">${t}</span>`).join('')}<span class="sp"></span>${slots(3,4)}</div>
        <div class="dlist">${DEC5.map((d,i)=>dcard(d,i)).join('')}</div><div class="dprev4"><img src="aqm_d5.png"><div><b>Placing the Old Anchor</b><span>Click the lit spot in the tank, or drag it along the sand.</span></div><button class="btn s ghostb">Cancel</button></div>
        <div class="dsum"><span class="lbl">From decorations</span><span class="chipn">+8% aquarium income</span><span class="chipn">+3% fish buffs</span></div>`
       :`${sortbar()}<div class="lhead"><span>Fish</span><span>Boost</span><span>Income</span><span></span></div><div class="list">${F.slice(0,13).map(f=>row(f,{w:1})).join('')}</div><div class="fade"></div>`}
      ${boostBlock.replace('blk bst','blk bst5')}</div></div>`; }
  document.getElementById('app').innerHTML=H; });
