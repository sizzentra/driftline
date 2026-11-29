// =====================================================================
// The Rods page on PC, laid out after the director's sketches of 2026-11-28 (docs/reference/ui_layouts/rods_page.webp and
// rods_change_rod.webp; director: "build the rods page now"): one page in place of three tabs (Your rods, Rod rack, Attachments).
//  - Top left: the rod in use (picture, name, level, what it gives, Upgrade or Max level, Change rod) with its attachment slots and
//    Clear all. Top right: the three presets. Scales sit at the right of the row of Upgrades pages.
//  - Below: every attachment as a card with its stat, tier and Buy or Upgrade, filtered by All, Owned or Not owned.
//  - Change rod opens a layer over the page with every rod (search, All, Owned, Not owned) and Equip, Buy or how to get it.
// Built from what the shared page draws (renderRods, d3_update.js; presets cx_pages.js): its buttons are moved, never copied, so
// what they do stays the same. Rules as today (director: presets keep a rod with its attachments; no Auto equip).
// =====================================================================
const RD={ layer:false, q:'', own:'all', att:'all' };
pageDone('rods',function rdLayout(P){ const body=P.querySelector('.pg08-body'); if(!body) return;
  const now=body.querySelector('.rodnow'), box=body.querySelector('.rp-box'), hs=[...body.querySelectorAll('h2')], rackH=hs.find(h=>/Rod rack/.test(h.textContent)), attH=hs.find(h=>/Attachments/.test(h.textContent));
  const rack=rackH&&rackH.nextElementSibling, grid=attH&&[...body.children].slice([...body.children].indexOf(attH)).find(c=>c.classList.contains('grid'));
  if(!now||!rack||!grid) return;
  /* one page: the section tabs, the strip and the intro give way */
  const nav=P.querySelector('.pg08-sheet > .bwx-nav'); if(nav) nav.remove(); const bar=P.querySelector(':scope > .pg08-bar'); if(bar) bar.remove(); P.classList.add('pg08-nobar');
  body.querySelectorAll(':scope > .pg08-note, :scope > p.sub').forEach(x=>x.remove()); [...body.children].forEach(c=>{ c.style.display=''; });
  /* Scales at the right of the row of Upgrades pages */
  const crumb=document.querySelector('#menuov #tabs .subbar'); if(crumb&&!crumb.querySelector('.rd-scales')) crumb.insertAdjacentHTML('beforeend',`<span class="rd-scales" title="Scales: rod and attachment upgrades">${RD_SC}<span>Scales</span><b>${fmt(S.scales)}</b></span>`);
  /* the rod in use: the level and its button on the right, with Change rod */
  const r=rod(), L=rodLvl(), right=now.querySelector('.row.spread > :last-child');
  if(right) right.insertAdjacentHTML('beforeend',`<button type="button" class="btn alt rd-change" data-rd="open">${RD_SW}<span>Change rod</span></button>`);
  const lab=now.querySelector('.rar'); if(lab) lab.textContent='In use';
  const h5=now.querySelector('h5'), used=rodAtts().filter(Boolean).length; if(h5) h5.outerHTML=`<div class="rd-ah"><h5>Attachments (${used} / ${r.slots})</h5>${used?'<button type="button" class="btn alt sm" data-rd="clear">Clear all</button>':''}</div>`;
  const top=document.createElement('div'); top.className='rd-top'; body.insertBefore(top,now); top.appendChild(now); if(box) top.appendChild(box);
  /* every attachment, with a filter */
  const owned=ATTS.filter(a=>S.atts[a.id]).length, ah=document.createElement('div'); ah.className='rd-sh';
  ah.innerHTML=`<h3>All attachments <span>${owned} / ${ATTS.length} owned</span></h3><div class="rd-f" role="group" aria-label="Show attachments">${[['all','All'],['own','Owned'],['not','Not owned']].map(([k,t])=>`<button type="button" class="chipb" data-rd="att:${k}" aria-pressed="${RD.att===k}">${t}</button>`).join('')}</div>`;
  attH.replaceWith(ah); grid.classList.add('rd-ag'); [...grid.children].forEach((t,i)=>{ const a=ATTS[i]; if(!a) return; t.dataset.own=S.atts[a.id]?'1':'0'; t.hidden=RD.att==='own'?!S.atts[a.id]:RD.att==='not'?!!S.atts[a.id]:false; });
  /* the rod rack becomes the Change rod layer */
  rackH.remove(); const lay=document.createElement('div'); lay.className='rd-layer'; lay.hidden=!RD.layer; lay.setAttribute('role','dialog'); lay.setAttribute('aria-label','Change rod');
  lay.innerHTML=`<div class="rd-lh"><span class="rd-li">${RD_SW}</span><div><h3>Change rod</h3><p>Pick a rod to use. Its attachments come with it; a preset in use follows.</p></div><button type="button" class="rd-x" data-rd="close" aria-label="Close">×</button></div>
    <div class="rd-lbar"><div class="rd-cur"><span class="rd-k">Current rod</span><b>${esc(r.name)} <i>Lv ${L}</i></b><small>${esc(Object.keys(r.st).length?Object.keys(r.st).map(k=>statTxt(k,r.st[k])).join(' · '):'No special stats')}</small></div>
    <input class="rd-q" type="search" placeholder="Search rods…" aria-label="Search rods" autocomplete="off" value="${esc(RD.q)}"><div class="rd-f" role="group" aria-label="Show rods">${[['all','All'],['own','Owned'],['not','Not owned']].map(([k,t])=>`<button type="button" class="chipb" data-rd="own:${k}" aria-pressed="${RD.own===k}">${t}</button>`).join('')}</div></div>`;
  rack.classList.add('rd-rg'); [...rack.children].forEach((t,i)=>{ const x=RODS[i]; if(!x) return; t.dataset.own=S.rods.owned.includes(x.id)?'1':'0'; t.dataset.k=(t.textContent||'').toLowerCase(); }); lay.appendChild(rack); P.appendChild(lay); rdFilter(P); });
/* the Scales pill sits in the row of Upgrades pages, which every Upgrades page shares: each draw takes it away first, and the Rods page puts it back */
panelStep({ before(){ document.querySelectorAll('#menuov .rd-scales').forEach(x=>x.remove()); } });
function rdFilter(P){ const rack=P.querySelector('.rd-rg'); if(!rack) return; const w=RD.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  for(const t of rack.children){ const own=t.dataset.own==='1'; t.hidden=(RD.own==='own'&&!own)||(RD.own==='not'&&own)||!w.every(x=>(t.dataset.k||'').includes(x)); } }
{ const inR=e=>{ const P=$('panel'); return P&&S.tab==='rods'&&P.contains(e.target)&&P.querySelector('.rd-top')?P:null; };
  document.addEventListener('click',e=>{ const P=inR(e); if(!P) return;
    /* equipping from the layer closes it: the page shows the new rod */
    if(e.target.closest('.rd-layer [data-act="rodeq"]')){ RD.layer=false; return; }
    const b=e.target.closest('[data-rd]'); if(!b) return; e.stopPropagation(); const [a,v]=b.dataset.rd.split(':');
    if(a==='open'||a==='close'){ RD.layer=a==='open'; const l=P.querySelector('.rd-layer'); if(l){ l.hidden=!RD.layer; if(RD.layer){ const q=l.querySelector('.rd-q'); if(q) q.focus(); } } return; }
    if(a==='own'){ RD.own=v; P.querySelectorAll('[data-rd^="own:"]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.rd==='own:'+v))); rdFilter(P); return; }
    if(a==='att'){ RD.att=v; renderPanel(); return; }
    if(a==='clear'){ for(let i=rod().slots-1;i>=0;i--){ const c=$('panel').querySelector(`[data-act="rodatt"][data-k="${i}:"]`); if(c) c.click(); } } },true);
  document.addEventListener('input',e=>{ const P=inR(e); if(!P||!e.target.classList.contains('rd-q')) return; RD.q=e.target.value; rdFilter(P); });
  document.addEventListener('keydown',e=>{ if(e.key!=='Escape'||!RD.layer) return; const P=$('panel'); const l=P&&S.tab==='rods'&&P.querySelector('.rd-layer'); if(l&&!l.hidden){ e.stopPropagation(); RD.layer=false; l.hidden=true; } },true); }
const RD_SC='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 16c3-6 9-9 16-8-2 6-7 10-14 10z"/><path d="M8 13c2 0 4 1 5 3M11 10c2 0 4 1 5 3"/></svg>';
const RD_SW='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>';
document.head.insertAdjacentHTML('beforeend',`<style>
body.pch-on #menuov #panel[data-pg-tab="rods"]{position:relative}
body.pch-on #menuov .subbar .rd-scales{margin-left:auto;display:inline-flex;align-items:center;gap:10px;padding:6px 16px;border:1px solid #ffd36a88;border-radius:999px;background:#0e1a2c;color:#ffd36a;font:700 14px var(--display,system-ui)}
body.pch-on #menuov .subbar .rd-scales span{color:#cfd9e4}
body.pch-on #menuov .subbar .rd-scales b{font:800 20px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .rd-top{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(320px,1fr);gap:16px;align-items:start;margin:0 0 16px}
body.pch-on #menuov #panel .rd-top > .rodnow{margin:0!important;padding:16px 18px!important;border-radius:16px}
body.pch-on #menuov #panel .rodnow h4{font-size:22px}
body.pch-on #menuov #panel .rodnow .rar{font-size:12px}
body.pch-on #menuov #panel .rodnow > .row.spread > :last-child{display:flex;flex-direction:column;align-items:flex-end;gap:8px}
body.pch-on #menuov #panel .rd-change{display:inline-flex;align-items:center;gap:8px;min-height:40px!important}
body.pch-on #menuov #panel .rd-ah{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:12px 0 2px;padding-top:10px;border-top:1px solid var(--line)}
body.pch-on #menuov #panel .rd-ah h5{margin:0}
body.pch-on #menuov #panel .rd-top > .rp-box{margin:0}
body.pch-on #menuov #panel .rd-top .rp-list{display:flex;flex-direction:column;gap:8px}
body.pch-on #menuov #panel .rd-top .rp-card{margin:0;padding:10px 14px}
body.pch-on #menuov #panel .rd-top .rp-card.empty{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:6px 12px;text-align:left}
body.pch-on #menuov #panel .rd-top .rp-card.empty .btn{margin-left:auto}
body.pch-on #menuov #panel .rd-sh{display:flex;align-items:center;gap:16px;margin:4px 0 10px}
body.pch-on #menuov #panel .rd-sh h3{margin:0 auto 0 0;font:800 20px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .rd-sh h3 span{margin-left:10px;font:700 14px var(--display,system-ui);color:#cfd9e4}
body.pch-on #menuov #panel .rd-f{display:flex;gap:6px}
body.pch-on #menuov #panel .rd-ag{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:8px!important}
body.pch-on #menuov #panel .rd-ag > .tile{margin:0!important;padding:8px 12px!important;display:flex;flex-direction:column;gap:3px}
body.pch-on #menuov #panel .rd-ag > .tile[hidden],body.pch-on #menuov #panel .rd-rg > .tile[hidden]{display:none}
body.pch-on #menuov #panel .rd-ag > .tile[data-own="0"]{opacity:.82}
body.pch-on #menuov #panel .rd-ag > .tile h4{font-size:16px;margin:0}
body.pch-on #menuov #panel .rd-ag > .tile .val{font-weight:800}
body.pch-on #menuov #panel .rd-ag > .tile > .btn,body.pch-on #menuov #panel .rd-ag > .tile > .badge{margin-top:auto;align-self:stretch;text-align:center;justify-content:center}
body.pch-on #menuov #panel .rd-layer{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;gap:12px;padding:18px 22px;border:1px solid #7fe3c455;border-radius:18px;background:#081120f7;box-shadow:0 20px 60px #000a;overflow:auto}
body.pch-on #menuov #panel .rd-layer[hidden]{display:none}
body.pch-on #menuov #panel .rd-lh{display:flex;align-items:center;gap:14px}
body.pch-on #menuov #panel .rd-li{color:#7fe3c4;display:grid}
body.pch-on #menuov #panel .rd-li svg{width:28px;height:28px}
body.pch-on #menuov #panel .rd-lh > div{flex:1 1 auto}
body.pch-on #menuov #panel .rd-lh h3{margin:0;font:800 26px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .rd-lh p{margin:2px 0 0;font-size:14px;color:#cfd9e4}
body.pch-on #menuov #panel .rd-x{width:42px;height:42px;border-radius:12px;border:1px solid var(--line);background:#0e1a2c;color:#fff;font:700 24px/1 system-ui;cursor:pointer}
body.pch-on #menuov #panel .rd-x:focus-visible,body.pch-on #menuov #panel .rd-change:focus-visible{outline:3px solid #7fe3c4;outline-offset:2px}
body.pch-on #menuov #panel .rd-lbar{display:flex;align-items:center;gap:14px}
body.pch-on #menuov #panel .rd-cur{flex:0 1 460px;min-width:0;display:flex;flex-direction:column;gap:2px;padding:10px 14px;border:1px solid #7fe3c4;border-radius:14px;background:#0e1a2c}
body.pch-on #menuov #panel .rd-k{font:800 12px var(--display,system-ui);letter-spacing:.06em;text-transform:uppercase;color:#7fe3c4}
body.pch-on #menuov #panel .rd-cur b{font:800 18px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .rd-cur b i{font-style:normal;color:#ffd36a;margin-left:6px}
body.pch-on #menuov #panel .rd-cur small{font-size:13px;color:#cfd9e4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.pch-on #menuov #panel .rd-q{flex:1 1 320px;max-width:440px;min-height:40px;margin:0 0 0 auto;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:#0a1424;color:#fff;font-size:15px}
body.pch-on #menuov #panel .rd-rg{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:10px!important}
body.pch-on #menuov #panel .rd-rg > .tile{margin:0!important;padding:10px 12px!important;display:flex;flex-direction:column;gap:4px}
body.pch-on #menuov #panel .rd-rg > .tile h4{font-size:16px;margin:0}
body.pch-on #menuov #panel .rd-rg > .tile.done{border-color:#ffd36a!important}
body.pch-on #menuov #panel .rd-rg > .tile > .btn,body.pch-on #menuov #panel .rd-rg > .tile > span.meta:last-child{margin-top:auto}
@media (max-width:1500px){
body.pch-on #menuov #panel .rd-top{grid-template-columns:minmax(0,1.4fr) minmax(280px,1fr)}
body.pch-on #menuov #panel .rd-ag{grid-template-columns:repeat(4,minmax(0,1fr))!important}
body.pch-on #menuov #panel .rd-rg{grid-template-columns:repeat(4,minmax(0,1fr))!important}
}
@media (max-width:1100px){
body.pch-on #menuov #panel .rd-top{grid-template-columns:minmax(0,1fr)}
body.pch-on #menuov #panel .rd-ag,body.pch-on #menuov #panel .rd-rg{grid-template-columns:repeat(3,minmax(0,1fr))!important}
body.pch-on #menuov #panel .rd-lbar{flex-wrap:wrap}
}
</style>`);
