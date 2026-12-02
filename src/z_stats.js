
// =====================================================================
// 0.3 Stats tab: everything that shapes your fishing in one place, read straight from the same
// functions the game uses (so it is always correct). Three short sections: Overview, Bonuses
// (where every bonus comes from), Gear. Plus preview-only tester tools (never in the release build).
// =====================================================================
let statSec='overview';
const pctS = v => (v>=0?'+':'−')+Math.round(Math.abs(v)*1000)/10+'%';
const mulS = v => '×'+(Math.round(v*100)/100).toFixed(2);
function statRow(label,val,note){ return `<div class="st-row"><span>${label}${note?`<small>${note}</small>`:''}</span><b>${val}</b></div>`; }
function statsHTML(){ const wx=weather(), b=BAIT[S.baitSel]||BAIT.worm, dm={rare:0,weight:1};
  const keys=STAT_SHEET;
  if(statSec==='bonuses'){ const rows=keys.map(k=>{ const parts=[buffSum(k),aqSum(k),petSum(k)*(1+featCatBonus('pets')),rodBonus(k)] /* the Pets Feats group doubles it */, raw=parts.reduce((a,c)=>a+c,0), tot=bonus(k), cap=BONUS_CAP[k];
      const cell=v=>v?`<td>${(k==='tension'||k==='calm'?'−':'+')+Math.round(v*1000)/10}%</td>`:'<td class="z">·</td>';
      return `<tr><th>${BK[k][0].toUpperCase()+BK[k].slice(1)}</th>${parts.map(cell).join('')}<td class="t">${tot?(k==='tension'||k==='calm'?'−':'+')+Math.round(tot*1000)/10+'%':'·'}${cap&&raw>cap?' <small>(max)</small>':''}</td></tr>`; }).join('');
    return `<p class="sub">Every bonus and where it comes from. Boosts are timed buffs from junk; Aquarium is your displayed fish; Pets are your favorite and companion; Rod includes its level and attachments.</p>
      <div class="st-table-wrap"><table class="st-table"><thead><tr><th></th><th>Boosts</th><th>Aquarium</th><th>Pets</th><th>Rod</th><th>Total</th></tr></thead><tbody>${rows}</tbody></table></div>`; }
  if(statSec==='gear'){ const g=k=>GEAR[k].fmt(gv(k));
    return `<div class="st-grid"><div class="tile"><h4>Tackle</h4>${statRow('Rod length',g('rod'),'Level '+S.gear.rod+' of '+(GEAR.rod.lv.length-1))}${statRow('Reel',g('reel'),'Level '+S.gear.reel+' of '+(GEAR.reel.lv.length-1))}${statRow('Line',g('line'),'Level '+S.gear.line+' of '+(GEAR.line.lv.length-1))}${statRow('Angler strength',strTxt(anglerStr()),'Line plus skills that lower tension')}
      ${statRow('Hook',g('hook'),'Level '+S.gear.hook+' of '+(GEAR.hook.lv.length-1))}${statRow('Cooler',g('cooler'))}${statRow('Fish finder',g('finder'))}</div>
      <div class="tile"><h4>Rod: ${esc(rod().name)}</h4>${statRow('Rod level',rodLvl()+' / 10')}${Object.keys(rod().st).map(k=>{ const n=k==='night'?'rare fish chance at night':(BK[k]||BK2[k]||k); return statRow(n[0].toUpperCase()+n.slice(1), pctS(rodStat(rod(),k,rodLvl()))); }).join('')||'<div class="meta">'+(rod().meme?'No stat: funny noises instead':'No stat of its own: the starting rod')+'</div>'}
      ${statRow('Attachments',rodAtts().length?rodAtts().map(a=>esc(ATT_I[a].name)).join(', '):'None')}</div>
      <div class="tile"><h4>Bait</h4>${statRow('In use',esc(b.name)+(S.baitSel!=='worm'?' · '+(S.bait[S.baitSel]||0)+' left':''))}${statRow('Bite speed',mulS(b.speed))}${statRow('Rare fish chance',b.rare?'+'+Math.round(b.rare*100)+'%':'—')}</div></div>`; }
  // overview
  const bite=biteSpeed(false), sh=shinyChance(false), rs=rareScore(dm,false,false), rsFar=rareScore(dm,true,false), sm=sellMult(), xm=xpMult(), cm=coinMult();
  /* 0.4: the real odds at this water, from the same weights as a catch (they used to come from a generic table) */ const oNow=catchOdds(), oBase=catchOdds({mul:()=>1}), legNow=oNow.legend, legW=oBase.legend, tw=1, epNow=oNow.epic, epBase=oBase.epic;
  return `<div class="st-grid">
    <div class="tile"><h4>Catching</h4>${statRow('Bite speed',mulS(bite),'Bait, level, skills, weather, boosts')}${statRow('Hook window',hookWin().toFixed(2)+' s')}${statRow('Rare fish score',rs.toFixed(2),'Far casts: '+rsFar.toFixed(2))}
      ${statRow('Epic or better',fmtOdds(epNow),'per fish here, '+fmtOdds(epBase)+' with no bonuses')}${statRow('Legendary or better',fmtOdds(legNow),'per fish here, '+fmtOdds(legW)+' with no bonuses')}${statRow('Shiny chance',(sh*100).toFixed(2)+'%')}${statRow('Hybrid chance',(hybridChance()*100).toFixed(2)+'%')}${statRow('Junk chance',(junkChance()*100).toFixed(1)+'%')}${statRow('Far casts count from',Math.round(farAt()*100)+'% power')}</div>
    <div class="tile"><h4>Fighting</h4>${statRow('Reel speed',reelSpeed().toFixed(2)+' m/s')}${statRow('Angler strength',strTxt(anglerStr()),'Your Line, plus skills that lower tension. Fish stronger than this are heavy for you.')}${statRow('Line strength',Math.round(wNum(gv('line')))+' '+wUnit())}${statRow('Line tension',mulS(tensionMult()),'Lower is better')}${statRow('Temper build-up',mulS(tempMult()),'Lower is better')}${statRow('Max line out',Math.round(gv('rod')*rodCast()+28+rodSpool())+' m')}</div>
    <div class="tile"><h4>Coins & XP</h4>${statRow('Sale price',mulS(sm),'Level, Haggler, rank, boosts, pearls')}${statRow('XP',mulS(xm))}${statRow('Wisdom Pearls',mulS(cm),S.pearls+' pearl'+(S.pearls===1?'':'s'))}${statRow('Titled shinies','+'+Math.round(titleLegacy()*100)+'% coins',Object.keys(S.titled||{}).length+' species and titles caught, up to +'+Math.round(TITLE_COIN_CAP*100)+'%')}${statRow('Streak bonus cap','+'+Math.round(streakCap()*100)+'% XP')}
      ${statRow('Aquarium',fmt(Math.round(tankRate()*60))+' / hour',S.tank.length+' fish · up to '+Math.round(offlineCap()/60)+' h away')}</div>
    <div class="tile"><h4>Right now</h4>${statRow('Water',esc(curLoc().name))}${statRow('Weather',esc(wxName(wx.k)),esc(wx.note||''))}${statRow('Time of day',isNight()?'Night':'Day')}${statRow('Active boosts',S.buffs.filter(x=>x.until>Date.now()).length||'None')}${statRow('Skill points',ptsFree()+' free · '+ptsSpent()+' spent')}</div>
  </div>`; }
function renderStats(P){ P.innerHTML=`<h2>Stats</h2><p class="sub">Everything that shapes your fishing, worked out exactly like the game does.</p>
  <div class="bwx-nav" role="tablist">${[['overview','Overview'],['bonuses','Bonuses'],['gear','Gear']].map(([k,n])=>`<button role="tab" data-act="statsec" data-k="${k}" aria-selected="${statSec===k}">${n}</button>`).join('')}</div>${statsHTML()}${window.DL_PREVIEW?testerHTML():''}`; }
// ---------- preview-only tester tools: for the director to test everything; the release build never shows them ----------
function testerHTML(){ const B=(k,t,alt)=>`<button class="btn${alt?' alt':''} sm" data-act="tester" data-k="${k}">${t}</button>`;
  return `<details class="tile st-test" open><summary><b>Tester tools</b> <span class="meta">· test builds only, never in the real game</span></summary><p class="sub">The test build has its own save, so your real game is untouched.</p>
  <div class="row" style="gap:6px;flex-wrap:wrap">${B('all','Unlock everything')}${B('coins','+1 billion coins',1)}${B('scales','+10,000 Scales & tickets',1)}${B('pearls','+20 Wisdom Pearls',1)}${B('pass','Tide Pass to level 50',1)}${B('lvl','+10 levels',1)}${B('log','Fill the Fish Log + oddities',1)}${B('feats','Finish every feat',1)}${B('cooler','Fill the cooler',1)}${B('time','Skip 8 hours (aquarium, spins)',1)}</div>
  <p class="sub" style="margin-top:8px"><b>Time and weather</b> (now ${testerNow()}): jump the game clock to any time of day or weather; the light changes the way it does in the game. Dawn and Dusk land just before they begin, so you see them happen.</p><div class="row" style="gap:6px;flex-wrap:wrap" role="group" aria-label="Time of day">${[['tod:.93','Dawn'],['tod:.2','Day'],['tod:.43','Dusk'],['tod:.7','Night']].map(([k,t])=>B(k,t,1)).join('')}${B('tod:real','Real time')}</div><div class="row" style="gap:6px;flex-wrap:wrap;margin-top:6px" role="group" aria-label="Weather">${WEATHERS.map(w=>B('wx:'+w.k,w.k,1)).join('')}</div>
  <p class="sub" style="margin-top:8px"><b>Feel lab</b> (now: ${({old:'Old',current:'Current',middle:'Middle',arcade:'Arcade',custom:'Your own mix'})[feelPresetName()]}): try the fight with different settings, live. Old is the fight before Cam’s changes, Current is Cam’s update, Middle and Arcade are new. Change any number after picking one; it’s kept on this device.</p>
  <div class="row" style="gap:6px;flex-wrap:wrap" role="group" aria-label="Feel presets">${[['old','Old'],['current','Current'],['middle','Middle'],['arcade','Arcade']].map(([k,t])=>{ const on=feelPresetName()===k; return `<button class="btn${on?'':' alt'} sm" data-act="tester" data-k="feelp:${k}" aria-pressed="${on}">${t}</button>`; }).join('')}</div>
  ${fishNew()?`<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:6px;margin-top:6px">${FEEL_KNOBS.map(([k,n,lo,hi,st])=>{ const v=FEEL[k]||0, onoff=st===1&&hi===1, val=onoff?(v?'On':'Off'):(k==='tell'?v.toFixed(1)+' s':'×'+v.toFixed(2).replace(/0$/,'')); return `<div class="row" style="gap:6px;align-items:center;justify-content:space-between"><span class="sub" style="margin:0">${n}</span><span class="row" style="gap:4px;align-items:center"><button class="btn alt sm" data-act="tester" data-k="feel:${k}:-1" aria-label="Less ${n}">−</button><b style="min-width:52px;text-align:center">${val}</b><button class="btn alt sm" data-act="tester" data-k="feel:${k}:1" aria-label="More ${n}">+</button></span></div>`; }).join('')}</div>`:''}
  <p class="sub" style="margin-top:8px">Run every automatic check for this device (5 to 10 minutes; keep the screen on; your test save is put back afterwards):</p><a class="btn alt sm" target="_blank" rel="noopener" href="${location.hostname==='localhost'?'sweep.html':'https://sizzentra.github.io/driftline/next/sweep.html'}?dev=${encodeURIComponent(window.DL_BUILD||'')}">Run every check</a>${testerPaint()}${testerPerf()}${testerErrs()}</details>`; }
/* Tester tools › performance recorder (2026-12-01, Cam's Pixel: "performance gets worse ... ramping input delay"; not reproducible on the PC):
   records 3 minutes of normal play on the tester's own phone in 10-second rows: how long frames take to arrive (gap), how much of that the
   game's own code takes (work), how late taps and drags are handled (input delay), long stalls, memory where the browser tells, the drawing
   resolution, the water, the weather and how much of the time was fighting. Test builds only; costs a few microseconds a frame while it runs. */
const PERFREC={on:false,until:0,rows:[],b:null,report:''};
function perfRecStart(){ if(!window.DL_PREVIEW) return; PERFREC.on=true; PERFREC.rows=[]; PERFREC.until=performance.now()+180000; PERFREC.b=null; PERFREC.report=''; PERFREC.t0=performance.now();
  if(!PERFREC.wired){ PERFREC.wired=true; const inp=e=>{ if(!PERFREC.on||!PERFREC.b) return; const d=performance.now()-e.timeStamp; if(d>=0&&d<5000){ PERFREC.b.inN++; PERFREC.b.inS+=d; PERFREC.b.inMax=Math.max(PERFREC.b.inMax,d); } };
    for(const ev of ['pointerdown','pointerup','pointermove','touchstart','touchend']) addEventListener(ev,inp,{capture:true,passive:true});
    try{ new PerformanceObserver(l=>{ if(!PERFREC.on||!PERFREC.b) return; for(const en of l.getEntries()){ PERFREC.b.long++; PERFREC.b.longMs+=en.duration; } }).observe({type:'longtask',buffered:false}); }catch(e){ oops('z_stats:perfrec longtask',e); } } }
function perfRecFrame(now,work){ const R=PERFREC; if(!R.on) return; const t=performance.now();
  if(!R.b) R.b={t0:t,last:now,n:0,gapS:0,gaps:[],workS:0,workMax:0,inN:0,inS:0,inMax:0,long:0,longMs:0,fight:0};
  const b=R.b, gap=now-b.last; b.last=now; if(gap>0&&gap<1000){ b.n++; b.gapS+=gap; b.gaps.push(gap); } b.workS+=work; b.workMax=Math.max(b.workMax,work); if(G.st==='reeling') b.fight++;
  if(t-b.t0>=10000){ b.gaps.sort((x,y)=>x-y); const mem=performance.memory?Math.round(performance.memory.usedJSHeapSize/1048576):null, wx=weather();
    R.rows.push({s:Math.round((b.t0-R.t0)/1000), fps:Math.round(b.n/((t-b.t0)/1000)), gap:+(b.gapS/Math.max(1,b.n)).toFixed(1), gap95:+(b.gaps[Math.floor(b.gaps.length*.95)]||0).toFixed(1), work:+(b.workS/Math.max(1,b.n)).toFixed(1), workMax:+b.workMax.toFixed(1),
      input:b.inN?+(b.inS/b.inN).toFixed(0):null, inputMax:b.inN?+b.inMax.toFixed(0):null, stalls:b.long, stallMs:Math.round(b.longMs), mem, dpr:+(DPR||1).toFixed(2), water:S.loc, wx:wx.k, fight:Math.round(b.fight/Math.max(1,b.n)*100)});
    R.b=null; if(t>=R.until) perfRecStop(); } }
function perfRecStop(){ const R=PERFREC; R.on=false; const L=['Driftline performance · '+(window.DL_BUILD||'')+' · '+GAME_VERSION+' · '+new Date().toISOString().slice(0,16).replace('T',' ')+' · screen '+innerWidth+'x'+innerHeight+' @'+(window.devicePixelRatio||1),
    'sec | fps | frame gap avg/95% ms | game work avg/max ms | input delay avg/max ms | stalls (ms) | memory MB | resolution | water, weather | fighting %'];
  for(const r of R.rows) L.push([r.s,r.fps,r.gap+'/'+r.gap95,r.work+'/'+r.workMax,(r.input==null?'-':r.input+'/'+r.inputMax),r.stalls+' ('+r.stallMs+')',(r.mem==null?'-':r.mem),r.dpr,r.water+' '+r.wx,r.fight+'%'].join(' | '));
  R.report=L.join('\n'); try{ localStorage.setItem('dl-perfrec',R.report); }catch(e){ oops('z_stats:perfrec save',e); } toast('Performance recording finished: copy it from Stats › Tester tools.'); }
function testerPerf(){ const R=PERFREC; let rep=R.report; if(!rep){ try{ rep=localStorage.getItem('dl-perfrec')||''; }catch(e){ oops('z_stats:perfrec read',e); } }
  return `<p class="sub" style="margin-top:8px"><b>Performance recorder</b>: press Start, close the menu and play normally for 3 minutes (fish, reel, change water if you like). It writes down how smooth the game was every 10 seconds. Then copy the box and send it.</p>
  <div class="row" style="gap:6px">${R.on?`<span class="sub" style="margin:0">Recording… ${Math.max(0,Math.ceil((R.until-performance.now())/1000))} s left</span><button class="btn alt sm" data-act="tester" data-k="perf:stop">Stop now</button>`:`<button class="btn sm" data-act="tester" data-k="perf:start">Start 3-minute recording</button>`}</div>
  ${rep?`<textarea readonly rows="8" style="user-select:text;-webkit-user-select:text;width:100%;font-size:11px" aria-label="Performance recording">${esc(rep)}</textarea>`:''}`; }
/* Tester tools › drawing cost (2026-12-02, director: "please do 1"): how much screen area the game paints each frame on the main water
   picture, and which part of the drawing paints it. Every fill, rectangle, picture copy and stroke is measured by the box it covers (in real
   pixels, after the zoom and sharpness), and charged to the function that drew it; see-through layers cost as much as solid ones, which is
   the point: on a phone the cost is the number of pixels mixed, not the number of shapes. Runs over 120 frames only when asked. */
const PAINTCOST={on:false,frames:0,by:{},report:''};
function paintCostRun(){ if(!window.DL_PREVIEW||PAINTCOST.on) return; const P=CanvasRenderingContext2D.prototype, keep={}, R=PAINTCOST; R.on=true; R.frames=0; R.by={}; R.box=null; R.total=0;
  const who=()=>{ const s=(new Error().stack||'').split('\n'); for(let i=3;i<s.length;i++){ const m=s[i].match(/at (?:Object\.|CanvasRenderingContext2D\.)?([\w$.]+) \(/)||s[i].match(/^\s*([\w$]+)@/); if(m&&!/^(paintCost|charge|P\.)/.test(m[1])) return m[1]; } return '(other)'; };
  const charge=(c,x,y,w,h)=>{ if(c!==g||!(w>0&&h>0)) return; const m=c.getTransform(), X=[], Y=[]; for(const [px,py] of [[x,y],[x+w,y],[x,y+h],[x+w,y+h]]){ X.push(m.a*px+m.c*py+m.e); Y.push(m.b*px+m.d*py+m.f); } const cw=g.canvas.width, ch=g.canvas.height, x0=Math.max(0,Math.min(...X)), x1=Math.min(cw,Math.max(...X)), y0=Math.max(0,Math.min(...Y)), y1=Math.min(ch,Math.max(...Y)); if(x1<=x0||y1<=y0) return; const a=(x1-x0)*(y1-y0); const k=a>cw*ch*.02?who():'(small shapes, each under 2% of the screen)'; R.by[k]=(R.by[k]||0)+a; R.total+=a; }; /* only the part that lands on the screen is counted (the sky strips are 1.7 screens wide and slide: the phone never paints what is off the edge); only the larger paints are named: looking up the caller of every small shape slowed the game to a crawl */
  const pt=(c,x,y)=>{ if(c!==g) return; const B=R.box||(R.box=[x,y,x,y]); if(x<B[0])B[0]=x; if(y<B[1])B[1]=y; if(x>B[2])B[2]=x; if(y>B[3])B[3]=y; };
  const wrap=(k,fn)=>{ keep[k]=P[k]; P[k]=function(...a){ try{ fn(this,a); }catch(e){ oops('z_stats:paintcost '+k,e); } return keep[k].apply(this,a); }; };
  wrap('beginPath',c=>{ if(c===g) R.box=null; });
  wrap('moveTo',(c,a)=>pt(c,a[0],a[1])); wrap('lineTo',(c,a)=>pt(c,a[0],a[1])); wrap('quadraticCurveTo',(c,a)=>{ pt(c,a[0],a[1]); pt(c,a[2],a[3]); }); wrap('bezierCurveTo',(c,a)=>{ pt(c,a[0],a[1]); pt(c,a[2],a[3]); pt(c,a[4],a[5]); });
  wrap('arc',(c,a)=>{ pt(c,a[0]-a[2],a[1]-a[2]); pt(c,a[0]+a[2],a[1]+a[2]); }); wrap('ellipse',(c,a)=>{ const ro=a[4]||0, co=Math.abs(Math.cos(ro)), si=Math.abs(Math.sin(ro)), rx=a[2]*co+a[3]*si, ry=a[2]*si+a[3]*co; pt(c,a[0]-rx,a[1]-ry); pt(c,a[0]+rx,a[1]+ry); }); /* the oval's own box (a flat cloud counted as a full square overstated the weather layers about threefold) */ wrap('rect',(c,a)=>{ pt(c,a[0],a[1]); pt(c,a[0]+a[2],a[1]+a[3]); });
  wrap('fill',c=>{ const B=R.box; if(c===g&&B) charge(c,B[0],B[1],B[2]-B[0],B[3]-B[1]); }); wrap('stroke',c=>{ const B=R.box; if(c===g&&B) charge(c,B[0]-1,B[1]-1,Math.max(2,B[2]-B[0]),Math.max(2,B[3]-B[1])); });
  wrap('fillRect',(c,a)=>charge(c,Math.min(a[0],a[0]+a[2]),Math.min(a[1],a[1]+a[3]),Math.abs(a[2]),Math.abs(a[3]))); wrap('clearRect',(c,a)=>charge(c,Math.min(a[0],a[0]+a[2]),Math.min(a[1],a[1]+a[3]),Math.abs(a[2]),Math.abs(a[3])));
  wrap('drawImage',(c,a)=>{ const img=a[0]; if(a.length>=9) charge(c,a[5],a[6],a[7],a[8]); else if(a.length>=5) charge(c,a[1],a[2],a[3],a[4]); else charge(c,a[1],a[2],img.width||0,img.height||0); });
  wrap('fillText',(c,a)=>charge(c,a[1],a[2]-12,String(a[0]||'').length*8,12));
  R.restore=()=>{ for(const k in keep) P[k]=keep[k]; R.on=false;
    const scr=g.canvas.width*g.canvas.height, n=Math.max(1,R.frames), rows=Object.entries(R.by).sort((a,b)=>b[1]-a[1]).slice(0,16), wx=weather();
    const L=['Driftline drawing cost · '+(window.DL_BUILD||'')+' '+GAME_VERSION+' · '+S.loc+' · '+wx.k+' · '+(nightness(phase())>.5?'night':'day')+' · picture '+g.canvas.width+'x'+g.canvas.height+' (sharpness '+(+(DPR||1).toFixed(2))+')',
      'Painted per frame: '+(R.total/n/scr).toFixed(1)+' screens ('+Math.round(R.total/n/1e6*10)/10+' million pixels); at 60 frames a second '+Math.round(R.total/n*60/1e6)+' million pixels a second',
      'Part of the drawing | screens per frame | share'];
    for(const [k,v] of rows) L.push(k+' | '+(v/n/scr).toFixed(2)+' | '+Math.round(v/R.total*100)+'%');
    R.report=L.join('\n'); try{ localStorage.setItem('dl-paintcost',R.report); }catch(e){ oops('z_stats:paintcost save',e); } toast('Drawing cost measured: see Stats › Tester tools.'); }; }
function paintCostFrame(){ const R=PAINTCOST; if(!R.on) return; if(++R.frames>=120) R.restore(); }
function testerPaint(){ const R=PAINTCOST; let rep=R.report; if(!rep){ try{ rep=localStorage.getItem('dl-paintcost')||''; }catch(e){ oops('z_stats:paintcost read',e); } }
  return `<p class="sub" style="margin-top:8px"><b>Drawing cost</b>: measures how much of the screen the game paints in each frame and which part of the drawing paints it on the water you are on. It closes the menu, measures for 2 seconds, and the result appears here.</p>
  <div class="row" style="gap:6px"><button class="btn sm" data-act="tester" data-k="paint:run">${R.on?'Measuring…':'Measure drawing cost'}</button></div>${rep?`<textarea readonly rows="8" style="user-select:text;-webkit-user-select:text;width:100%;font-size:11px" aria-label="Drawing cost">${esc(rep)}</textarea>`:''}`; }
/* Tester tools › errors the game passed over (oops, a3_plat.js): only shown once there is one, so a clean session looks as before */
function testerErrs(){ const L=oopsList().map(r=>r.where+' ×'+r.n+(r.msg?': '+r.msg:'')); if(!L.length) return '';
  return `<p class="sub" style="margin-top:8px"><b>Errors the game passed over</b> since it was opened (${L.length}): nothing broke on screen, but each is a fault worth sending. Copy the box and send it.</p><textarea readonly rows="${Math.min(6,L.length+1)}" style="user-select:text;-webkit-user-select:text" aria-label="Errors the game passed over">${esc(L.join('\n'))}</textarea>`; }
/* Tester tools › Time and weather (director, 2026-11-22: "I can't control the weather on the tester tools"): the test build's clock is
   moved forward to the nearest moment with that time of day or weather (kept across reloads; check pages ignore it), so the scene,
   its light and its fish all follow as in the game. Back to the real clock with Real time. */
function testerNow(){ try{ const p=phase(), n=p>=.95||p<.05?'dawn':p<.45?'day':p<.55?'dusk':'night'; return n+' · '+weather().k; }catch(e){ oops('z_stats:testerNow',e); return ''; } }
function testerClock(k){ const keep=()=>{ try{ localStorage.setItem('dl-test-toff',String(window.__tOff||0)); }catch(e){ oops('z_stats:localStorage.setItem',e); } };
  if(k==='tod:real'){ window.__tOff=0; keep(); return 'Back to the real clock: '+testerNow()+'.'; }
  const ph=()=>(Date.now()/1000%CYCLE)/CYCLE, near=(a,b,d)=>{ const x=Math.abs(a-b); return Math.min(x,1-x)<=d; }, base=window.__tOff||0, raw=()=>weatherAt(Math.floor(Date.now()/1000/WX_LEN)).k;
  const find=(pre,ok)=>{ for(let i=1;i<200000;i++){ window.__tOff=base+i*13000; if(pre()&&ok()) return true; /* 13 s steps: not a divisor of the 6-minute day, so every time of day comes round */ } window.__tOff=base; return false; };
  const steady=()=>wxLeft()>45&&wxAmt()>=1; let found;
  if(k.startsWith('tod:')){ const t=+k.slice(4), cur=weather().k; found=find(()=>near(ph(),t,.015)&&raw()===cur,()=>weather().k===cur&&steady())||find(()=>near(ph(),t,.015),()=>true); }
  else { const w=k.slice(3), p0=ph(); if(!wxFits(S.loc,w)) return w+' never comes to this water (only weather that fits it does).'; found=find(()=>raw()===w&&near(ph(),p0,.05),()=>weather().k===w&&steady())||find(()=>raw()===w,()=>weather().k===w&&steady()); }
  keep(); return found?'Clock moved: '+testerNow()+'.':'That moment could not be found.'; }
function testerUnlock(k){ if(!window.DL_PREVIEW) return; if(k==='paint:run'){ paintCostRun(); if(typeof closeMenu==='function') closeMenu(); return 'Measuring the drawing cost for 2 seconds.'; } if(k==='perf:start'){ perfRecStart(); if(typeof closeMenu==='function') closeMenu(); return 'Recording for 3 minutes: play normally.'; } if(k==='perf:stop'){ if(PERFREC.on) perfRecStop(); return; } if(k.startsWith('tod:')||k.startsWith('wx:')) return testerClock(k); const o=S.owned, U=(arr,ids)=>{ for(const id of ids) if(!arr.includes(id)) arr.push(id); };
  if(k.startsWith('feelp:')||k.startsWith('feel:')){ if(G.st==='reeling'||G.st==='bite') return 'Finish this fish first.'; if(k.startsWith('feelp:')){ const p=k.slice(6); feelPreset(p); return ({old:'Old fishing: the fight before Cam’s changes.',current:'Current: Cam’s update as it was.',middle:'Middle: shorter fights, warnings, rewards, perfect pulls and combos.',arcade:'Arcade: the snappiest fights with the biggest rewards.'})[p]; } const [,kn,d]=k.split(':'); feelNudge(kn,+d); return ''; } /* Feel lab */
  if(k==='fishnew'||k==='fishold'){ if(G.st==='reeling'||G.st==='bite') return 'Finish this fish first.'; setFishOld(k==='fishold'); return k==='fishold'?'Old fishing on: the fight as it was before Cam’s changes.':'New fishing on: Cam’s fight feel.'; }
  if(k==='coins'){ S.money+=1e9; return 'One billion coins added.'; } if(k==='scales'){ S.scales+=1e4; S.tickets+=1e4; return 'Scales and tickets added.'; }
  if(k==='pearls'){ S.pearls=(S.pearls||0)+20; return '20 Wisdom Pearls added: spend them in Prestige, Pearl relics.'; }
  if(k==='pass'){ S.pass.lvl=Math.max(S.pass.lvl,50); return 'Tide Pass set to level 50. Claim your rewards in the Tide Pass tab.'; }
  if(k==='lvl'){ for(let i=0;i<10;i++){ try{ addXP(Math.max(1,xpNeed(S.lvl)-S.xp)); }catch(e){ oops('z_stats:tester-lvl',e); S.lvl++; } } return 'Now level '+S.lvl+'.'; }
  if(k==='log'){ const now=Date.now(); for(const sp of SP){ if(!S.journal[sp.id]) S.journal[sp.id]={n:1,best:1,min:1,sh:false,pr:false,tr:false,bv:0,first:now}; } for(const j of JUNK) if(!S.junk[j.id]) S.junk[j.id]=1; try{ checkFeats(); }catch(e){ oops('z_stats:checkFeats',e); } return 'Every fish species and oddity is now in your Fish Log.'; }
  if(k==='feats'){ let n=0; try{ for(const f of FEATS){ if(!S.feats[f.id]){ S.feats[f.id]=true; n++; } } }catch(e){ oops('z_stats:tester-feats',e); return 'Feats could not be finished: '+e.message; } return n+' feats finished (their rewards were not paid out).'; }
  if(k==='cooler'){ const pool=SP.filter(s=>s.loc===S.loc); let n=0; while(S.cooler.length<gv('cooler')&&n<200){ const sp=pool[n%pool.length]; S.cooler.push({id:sp.id,kg:1,value:100,sh:0,tr:0}); n++; } return n+' fish added to your cooler.'; }
  if(k==='time'){ const h=8*3600e3; try{ S.tankT=(S.tankT||Date.now())-h; accrue(); }catch(e){ oops('z_stats:skip-aquarium',e); } try{ S.wheelT=(S.wheelT||Date.now())-h; accrueSpins(); }catch(e){ oops('z_stats:skip-spins',e); } return 'Skipped 8 hours: collect your aquarium and spins.'; }
  S.money+=1e9; S.scales+=1e4; S.tickets+=1e4; S.pearls=(S.pearls||0)+20; S.unlocked=LOCS.map(l=>l.id); for(const g in GEAR) S.gear[g]=GEAR[g].lv.length-1;
  U(S.rods.owned,RODS.map(r=>r.id)); for(const r of RODS) S.rods.lvl[r.id]=10; for(const a of ATTS) S.atts[a.id]=ATT_MAX;
  U(o.hats,HATS.map(h=>h.id)); U(o.cols,SHOP_COLS.map(c=>c[0])); U(o.pats,PATTERNS.map(p=>p[0])); U(o.outfits,OUTFITS.map(x=>x[0])); U(o.glasses,GLASSES.map(x=>x[0])); U(o.shoes,SHOES.map(x=>x[0])); U(o.necks,NECKS.map(x=>x[0])); U(o.backs,BACKS.map(x=>x[0]));
  U(o.pets,PETS.filter(p=>(p.id!=='lily'||o.pets.includes('lily'))&&(p.id!=='daxniko'||o.pets.includes('daxniko'))).map(p=>p.id)); U(S.petTints,PET_TINTS.map(x=>x[0])); U(S.petAccs,PET_ACCS.map(x=>x[0]));
  U(S.aq.owned,[...DECOR.map(d=>d.id),...THEMES.map(x=>x[0]),...SANDS.map(x=>x[0])]); S.tankSlots=TANK_COST.length;
  for(const b2 in BAIT) if(b2!=='worm') S.bait[b2]=(S.bait[b2]||0)+99; S.lvl=Math.max(S.lvl,40); S.tokens.small+=5; S.tokens.big+=5; S.tokens.legend+=5;
  return 'Everything unlocked for testing.'; }
panelStep({ before(){ if(S.tab==='stats'){ renderStats($('panel')); return 'drawn'; } } });
actOn('statsec tester', function(b){ if(b.dataset.act==='statsec'){ statSec=b.dataset.k; return 'render'; }
  if(b.dataset.act==='tester'){ const m=testerUnlock(b.dataset.k); if(m){ toast(m); save(); lastHud=''; } return 'render'; } });
// the tab itself, next to Save
{ const sv=document.querySelector('#tabs [data-tab="save"]'); if(sv&&!document.querySelector('#tabs [data-tab="stats"]')){ sv.insertAdjacentHTML('beforebegin','<button role="tab" data-tab="stats" aria-selected="false" data-label="📊 Stats"></button>'); const nb=document.querySelector('#tabs [data-tab="stats"]'); nb.innerHTML=tabHTML(nb.dataset.label); } }
document.head.insertAdjacentHTML('beforeend',`<style>
.st-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(260px,1fr));gap:12px}
.st-row{display:flex;justify-content:space-between;gap:10px;padding:6px 0;border-bottom:1px solid #ffffff0e;align-items:baseline}
.st-row:last-child{border-bottom:0} .st-row span{color:var(--muted);display:flex;flex-direction:column} .st-row small{font-size:11px;opacity:.75} .st-row b{color:#fff;text-align:right;white-space:nowrap}
.st-table-wrap{overflow-x:auto;border-radius:14px;border:1px solid var(--line)}
.st-table{width:100%;border-collapse:collapse;font-size:13px;background:var(--glass,#16243a)}
.st-table th,.st-table td{padding:8px 10px;text-align:right;border-bottom:1px solid #ffffff0e;white-space:nowrap}
.st-table thead th{color:var(--muted);font-weight:600;font-size:11.5px;letter-spacing:.04em;text-transform:uppercase}
.st-table tbody th{text-align:left;color:var(--ink);font-weight:600} .st-table td.z{color:#ffffff30} .st-table td.t{color:#ffd36a;font-weight:700}
.st-test{margin-top:14px;border-color:#ff9a5c55} .st-test summary{cursor:pointer}
</style>`);
document.head.insertAdjacentHTML('beforeend',`<style>
.pn-head{text-align:center;margin:2px 0 10px} .pn-head h3{margin:2px 0 0}
.pn-grid{display:flex;flex-direction:column;gap:8px;text-align:left}
.pn-sec{background:#0e1a2c;border:1px solid #ffffff14;border-radius:12px;padding:9px 12px 7px}
.pn-sec h4{margin:0 0 5px;font-weight:800;color:#ffd36a;font-size:12.5px;letter-spacing:.06em;text-transform:uppercase}
.pn-sec ul{margin:0;padding-left:18px;line-height:1.5;text-align:left} .pn-sec li{margin:0 0 4px} .pn-sec li:last-child{margin-bottom:0}
.pn-older{margin-top:12px;text-align:left} .pn-older>summary{cursor:pointer;font-weight:800;color:#9fb4cc;font-size:12.5px;letter-spacing:.05em;text-transform:uppercase;padding:6px 2px} .pn-older[open]>summary{margin-bottom:8px}
.pn-in{margin:6px 0 10px}
#evin ul{max-height:calc(58*var(--uvh,1vh));overflow:auto;padding-right:6px}
#evin .pn-sec ul{max-height:none;overflow:visible;padding-right:0}
#evin:has(.pn-grid){max-height:calc(88*var(--uvh,1vh));overflow-y:auto}</style>`); /* patch notes: one card per topic on every device (director, 2026-11-30); PC widens them in its own files */
