// Aquarium layout mockups (pictures only, not the game). ?v=pcA|pcB|phA|phB
const V=new URLSearchParams(location.search).get('v')||'pcA';
const RC={Common:'#b9c3cc',Uncommon:'#5fd38a',Rare:'#5aa7ff',Epic:'#b680ff',Legendary:'#ffc24a',Mythic:'#ff6ad5'};
const fmt=n=>n>=1e6?(n/1e6).toFixed(n>=1e7?1:2).replace(/\.0+$/,'')+'M':n>=1e3?(n/1e3).toFixed(n>=1e5?0:1).replace(/\.0$/,'')+'K':String(n);
const fmtFull=n=>n.toLocaleString('en-US');
const ICON={feed:'<svg viewBox="0 0 24 24"><path d="M5 14c3-7 11-7 14 0" /><circle cx="9" cy="17" r="1.6"/><circle cx="15" cy="17" r="1.6"/><circle cx="12" cy="19.5" r="1.6"/></svg>',
  eye:'<svg viewBox="0 0 24 24"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  out:'<svg viewBox="0 0 24 24"><path d="M14 4h6v6M20 4l-9 9M18 14v5H5V6h5"/></svg>',
  coin:'<i class="coin"></i>', lock:'<svg viewBox="0 0 24 24"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 0 1 8 0v3"/></svg>',
  plus:'<svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg>', back:'<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>'};
const chips=b=>{ if(!b) return ''; const m=b.match(/^(.*?)(?:\s*\((\w+) boost\))?$/); return `<span class="chip">${m[1]}</span>`+(m[2]?`<span class="chip boost">${m[2]} boost</span>`:''); };
const DEC=[['Kelp Patch','+3% fish buffs','fish'],['Floating Duck','+4% aquarium income','inc'],['Giant Shell','+4% aquarium income','inc'],['Underwater Bonsai','+5% fish buffs','fish'],['Starfish Family','+5% fish buffs','fish'],['Old Anchor','+4% aquarium income','inc'],['Coral Tree','+5% fish buffs','fish'],['Giant Pizza Slice','+4% aquarium income','inc']];
fetch('aqdata.json').then(r=>r.json()).then(D=>{
  const F=D.fish.map((f,i)=>Object.assign(f,{img:'aqm_f'+i+'.png'})).sort((a,b)=>b.inc-a.inc); const rate=959240, ready='61.9M';
  const card=(f,mode)=>`<div class="fc ${mode||''}"><div class="fimg" style="--rc:${RC[f.r]}"><img src="${f.img}"></div><div class="fbody"><div class="frow"><b class="fname">${f.name}</b><span class="pill" style="--rc:${RC[f.r]}">${f.r}</span></div>
    <div class="fmeta">${f.w} lb · <span class="inc">${ICON.coin}${fmtFull(f.inc)}/h</span></div><div class="chips">${chips(f.bon)}</div></div>
    <div class="facts"><button class="ib feed" title="Feed">${ICON.feed}<span>Feed</span></button><button class="ib" title="Inspect">${ICON.eye}<span>Inspect</span></button><button class="ib" title="To cooler">${ICON.out}<span>Cooler</span></button></div></div>`;
  const row=f=>`<div class="fr"><div class="fimg sm" style="--rc:${RC[f.r]}"><img src="${f.img}"></div><b class="fname">${f.name}</b><span class="pill" style="--rc:${RC[f.r]}">${f.r}</span><span class="w">${f.w} lb</span><span class="inc">${ICON.coin}${fmtFull(f.inc)}/h</span><span class="chips">${chips(f.bon)}</span>
    <span class="racts"><button class="ib feed" title="Feed">${ICON.feed}</button><button class="ib" title="Inspect">${ICON.eye}</button><button class="ib" title="To cooler">${ICON.out}</button></span></div>`;
  const boosts=`<span class="chip big">+21% XP</span><span class="chip big">+11% rare fish chance</span><span class="chip big">+11% shiny chance</span><span class="chip big">−13% line tension</span><span class="chip big more">+4 more</span>`;
  const nib=`<span class="nib" style="--rc:${RC.Common}">Common 3</span><span class="nib" style="--rc:${RC.Uncommon}">Uncommon 1</span><span class="nib off" style="--rc:${RC.Rare}">Rare 0</span><span class="nib off" style="--rc:${RC.Epic}">Epic 0</span><span class="nib off" style="--rc:${RC.Legendary}">Legendary 0</span><span class="nib off" style="--rc:${RC.Mythic}">Mythic 0</span>`;
  const pchead=`<div class="pchead"><div class="hs"><small>LEVEL</small><b>40</b></div><div class="hs"><small>COINS</small><b>${ICON.coin}3.00B</b></div><div class="hs"><small>SCALES</small><b>19,974</b></div>
    ${['Quests','Map','Upgrades','Collection','Challenges','Customize','Prestige'].map(t=>`<span class="hb">${t}</span>`).join('')}<span class="hb2">COOLER<br><b>5 / 175</b></span><span class="hb2 on">AQUARIUM<br><b>959K/h</b></span><span class="hb2">FISH LOG<br><b>9/1040</b></span><span class="hb2">BOUNTIES<br><b>3 here</b></span><span class="sp"></span><span class="hb">Settings</span></div>`;
  const tank=(h)=>`<div class="tank" style="height:${h}px"><img src="aqm_tank.png"><div class="tankbadges"><span class="tb">19 / 24 fish</span><span class="tb gold">${ICON.coin}959K/h</span></div></div>`;
  const decoGrid=(n,cols)=>`<div class="dgrid" style="grid-template-columns:repeat(${cols},1fr)">${DEC.slice(0,n).map(([nm,fx,k],i)=>`<div class="dc"><div class="dimg"><img src="aqm_d${i}.png"></div><div><b>${nm}</b><div class="dfx ${k}">${fx}</div><div class="dst">${i<3?'<span class="placed">Placed</span>':'<span class="own">Owned · place</span>'}</div></div></div>`).join('')}</div>`;
  let H='';
  if(V==='pcA'){ document.body.className='pc';
    H=pchead+`<div class="page"><div class="band"><button class="back">${ICON.back}Back to fishing</button><div class="bt"><h1>Aquarium</h1><p>Visitors pay to see your fish, even while you are away. Every fish adds its boost.</p></div>
      <div class="seg"><span class="on">Your tank · 19</span><span>Decorate · 8</span></div></div>
      ${tank(300)}
      <div class="cols"><aside class="side"><div class="earn"><small>Earning</small><b>${ICON.coin}959K<i>/h</i></b><small>Ready to collect</small><b class="rd">${ICON.coin}${ready}</b><button class="big gold">Collect ${ready}</button></div>
        <div class="feedbox"><div class="lbl">Feed all fish</div><div class="feedrow">${['1×','5×','10×','20×','50×','100×'].map((t,i)=>`<span class="fx ${i==0?'on':''}">${t}</span>`).join('')}</div><button class="big teal">Feed fish</button><div class="lbl">Your Nibbles</div><div class="nibs">${nib}</div></div>
        <div class="boostbox"><div class="lbl">Boosts from your tank</div><div class="chips">${boosts}</div></div></aside>
        <section class="main"><div class="toolbar"><span class="lbl">Sort</span>${['Income','Rarity','Newest','Oldest','Species'].map((t,i)=>`<span class="sb ${i==0?'on':''}">${t}</span>`).join('')}<span class="sp"></span><span class="hint">Tank 19 / 24 · tap a fish to inspect</span></div>
        <div class="grid3">${F.slice(0,9).map(f=>card(f)).join('')}</div></section></div></div>`; }
  if(V==='pcB'){ document.body.className='pc';
    H=pchead+`<div class="page"><div class="band2"><button class="back">${ICON.back}Back</button><div class="bt"><h1>Aquarium</h1><div class="fill"><i style="width:79%"></i></div><small>19 of 24 spots · 5 free</small></div>
      <div class="stat"><small>Earning</small><b>${ICON.coin}959K/h</b></div><div class="stat"><small>Ready</small><b class="rd">${ICON.coin}${ready}</b></div><button class="big gold">Collect</button><button class="big teal">Feed fish</button></div>
      <div class="splitB"><div class="leftB">${tank(420)}<div class="boostrow"><span class="lbl">Tank boosts</span>${boosts}</div><div class="nibrow"><span class="lbl">Nibbles</span>${nib}<span class="sp"></span><span class="lbl">Feed</span>${['1×','5×','10×','20×','50×','100×'].map((t,i)=>`<span class="fx ${i==0?'on':''}">${t}</span>`).join('')}</div>
        <div class="decostrip"><div class="lbl">Decorations · 3 of 4 placed</div><div class="dstrip">${[1,2,5].map(i=>`<div class="dmini"><img src="aqm_d${i}.png"></div>`).join('')}<div class="dmini add">${ICON.plus}</div></div></div></div>
      <div class="rightB"><div class="seg"><span class="on">Your tank · 19</span><span>Decorate · 8</span></div><div class="listhead"><span>Fish</span><span>Rarity</span><span>Weight</span><span class="on">Income ▾</span><span>Boost</span><span></span></div>
        <div class="list">${F.slice(0,11).map(row).join('')}</div></div></div></div>`; }
  if(V==='phA'){ document.body.className='ph';
    H=`<div class="phbar"><button class="pback">${ICON.back}</button><b>Aquarium</b><span class="pstat">${ICON.coin}959K/h</span><span class="pstat">19/24</span><span class="seg sm"><span class="on">Tank</span><span>Decorate</span></span></div>
      <div class="phA"><div class="phL">${tank(150)}<div class="earn sm"><div><small>Ready</small><b class="rd">${ICON.coin}${ready}</b></div><button class="big gold">Collect</button></div>
        <div class="feedsm"><button class="big teal">Feed fish</button><span class="fx on">1×</span><span class="fx">10×</span><span class="fx">100×</span></div><div class="nibs sm">${nib}</div></div>
        <div class="phR"><div class="toolbar sm"><span class="sb on">Income</span><span class="sb">Rarity</span><span class="sb">Newest</span><span class="sb">Species</span></div><div class="plist">${F.slice(0,5).map(f=>card(f,'compact')).join('')}</div></div></div>`; }
  if(V==='phB'){ document.body.className='ph';
    H=`<div class="phbar"><button class="pback">${ICON.back}</button><b>Aquarium</b><span class="sp"></span><span class="seg sm"><span class="on">Your tank</span><span>Decorate</span></span></div>
      ${tank(118)}<div class="sumbar"><div class="stat sm"><small>Earning</small><b>${ICON.coin}959K/h</b></div><div class="stat sm"><small>Ready</small><b class="rd">${ICON.coin}${ready}</b></div><button class="big gold s">Collect</button><button class="big teal s">Feed ▾</button><span class="sp"></span><span class="stat sm"><small>Tank</small><b>19 / 24</b></span></div>
      <div class="grid2">${F.slice(0,4).map(f=>card(f,'compact')).join('')}</div>`; }
  if(V==='pcD'){ document.body.className='pc';
    H=pchead+`<div class="page"><div class="band"><button class="back">${ICON.back}Back to fishing</button><div class="bt"><h1>Aquarium</h1><p>Decorations add boosts to your whole tank. 3 of 4 spots used.</p></div><div class="seg"><span>Your tank · 19</span><span class="on">Decorate · 8</span></div></div>
      ${tank(300)}<div class="toolbar"><span class="lbl">Show</span>${['All','Income','Fish buffs','Showpiece'].map((t,i)=>`<span class="sb ${i==0?'on':''}">${t}</span>`).join('')}<span class="sp"></span><span class="hint">Placed decorations show in the tank</span></div>${decoGrid(8,4)}</div>`; }
  if(V==='phD'){ document.body.className='ph';
    H=`<div class="phbar"><button class="pback">${ICON.back}</button><b>Aquarium</b><span class="sp"></span><span class="seg sm"><span>Your tank</span><span class="on">Decorate</span></span></div>
      ${tank(150)}<div class="toolbar sm"><span class="sb on">All</span><span class="sb">Income</span><span class="sb">Fish buffs</span><span class="sb">Showpiece</span><span class="sp"></span><span class="hint">3 of 4 placed</span></div>${decoGrid(6,3)}`; }
  document.getElementById('app').innerHTML=H; document.body.dataset.ready='1'; });
