// =====================================================================
// The Rods page laid out after the director's sketches of 2026-11-28 (docs/reference/ui_layouts/rods_page.webp and rods_change_rod.webp;
// director: "build the rods page now", phones: "yes build it"): one page in place of three tabs (Your rods, Rod rack, Attachments).
//  - Top: the rod in use (picture, name, level, what it gives, Upgrade or Max level, Change rod) with its attachment slots (one picker a
//    slot) and Clear all, beside the three presets. Scales sit at the end of the row of Upgrades pages.
//  - Below: every attachment as a card with its stat, tier and Buy or Upgrade, filtered by All, Owned or Not owned.
//  - Change rod opens a layer over the page with every rod (search, All, Owned, Not owned) and Equip, Buy or how to get it.
// Built from what renderRods (d3_update.js) and the presets box (cx_pages.js) draw: their buttons are moved, never copied, so what they do
// stays the same. Rules as today (director: presets keep a rod with its attachments; no Auto equip). The structure is written once here;
// each platform styles it in its own file.
// =====================================================================
const RD={ layer:false, q:'', own:'all', att:'all' };
pageDone('rods',function rdLayout(P){ const body=P.querySelector('.pg08-body'); if(!body) return;
  const now=body.querySelector('.rodnow')||[...body.querySelectorAll(':scope > .tile')].find(t=>/in your hands/i.test(t.textContent)), box=body.querySelector('.rp-box'), hs=[...body.querySelectorAll('h2')], rackH=hs.find(h=>/Rod rack/.test(h.textContent)), attH=hs.find(h=>/Attachments/.test(h.textContent));
  const rack=rackH&&rackH.nextElementSibling, grid=attH&&[...body.children].slice([...body.children].indexOf(attH)).find(c=>c.classList.contains('grid'));
  if(!now||!rack||!grid) return;
  /* every attachment slot is one picker, so rods with 2 or 3 slots show all of them (each slot used to list every attachment, which pushed
     slots 2 and 3 out of sight); its choices are the slot's own buttons */
  now.classList.add('rd-slots'); now.querySelectorAll('.slotrow').forEach(row=>{ const chips=row.querySelector('.chips'); if(!chips||row.querySelector('select')) return; const btns=[...chips.querySelectorAll('[data-act="rodatt"]')];
    const sel=document.createElement('select'); sel.className='rd-sel'; sel.setAttribute('aria-label',(row.querySelector('b')||{}).textContent||'Attachment slot');
    btns.forEach(b=>{ const o=document.createElement('option'); o.value=b.dataset.k; o.textContent=b.textContent.replace(/\s+/g,' ').trim(); if(b.getAttribute('aria-pressed')==='true') o.selected=true; sel.appendChild(o); });
    sel.addEventListener('change',e=>{ e.stopPropagation(); const b=btns.find(x=>x.dataset.k===sel.value); if(b) b.click(); });
    chips.hidden=true; chips.style.display='none'; row.appendChild(sel); });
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
    <div class="rd-lbar"><div class="rd-cur"><span class="rd-k">Current rod</span><b>${esc(r.name)} <i>Lv ${L}</i></b><small>${esc(rodStatLine(r,L))}</small></div>
    <input class="rd-q" type="search" placeholder="Search rods…" aria-label="Search rods" autocomplete="off" value="${esc(RD.q)}"><div class="rd-f" role="group" aria-label="Show rods">${[['all','All'],['own','Owned'],['not','Not owned']].map(([k,t])=>`<button type="button" class="chipb" data-rd="own:${k}" aria-pressed="${RD.own===k}">${t}</button>`).join('')}</div></div>`;
  rack.classList.add('rd-rg'); [...rack.children].forEach((t,i)=>{ const x=RODS[i]; if(!x) return; t.dataset.own=S.rods.owned.includes(x.id)?'1':'0'; t.dataset.k=(t.textContent||'').toLowerCase(); }); lay.appendChild(rack); P.appendChild(lay); rdFilter(P);
  /* the height the page has to show things in, for a platform that sizes rows to fit it exactly (phones: three rows of attachments, director 2026-11-29) */
  P.style.setProperty("--rd-h",body.clientHeight+"px"); });
/* the Scales pill sits in the row of Upgrades pages, which every Upgrades page shares: each draw takes it away first, and the Rods page puts it back */
panelStep({ before(){ document.querySelectorAll('#menuov .rd-scales').forEach(x=>x.remove()); } });
function rdFilter(P){ const rack=P.querySelector('.rd-rg'); if(!rack) return; const w=RD.q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  for(const t of rack.children){ const own=t.dataset.own==='1'; t.hidden=(RD.own==='own'&&!own)||(RD.own==='not'&&own)||!w.every(x=>(t.dataset.k||'').includes(x)); } }
{ const inR=e=>{ const P=$('panel'); return P&&S.tab==='rods'&&P.contains(e.target)&&P.querySelector('.rd-top')?P:null; };
  document.addEventListener('click',e=>{ const P=inR(e); if(!P) return;
    /* equipping from the layer closes it: the page shows the new rod */
    if(e.target.closest('.rd-layer [data-act="rodeq"]')){ RD.layer=false; return; }
    const b=e.target.closest('[data-rd]'); if(!b) return; e.stopPropagation(); const [a,v]=b.dataset.rd.split(':');
    if(a==='open'||a==='close'){ RD.layer=a==='open'; const l=P.querySelector('.rd-layer'); if(l){ l.hidden=!RD.layer; if(RD.layer){ const q=l.querySelector('.rd-q'); if(q&&matchMedia('(pointer:fine)').matches) q.focus(); /* director, 2026-11-29: a touch screen opens its keyboard only when search is tapped */ } } return; }
    if(a==='own'){ RD.own=v; P.querySelectorAll('[data-rd^="own:"]').forEach(x=>x.setAttribute('aria-pressed',String(x.dataset.rd==='own:'+v))); rdFilter(P); return; }
    if(a==='att'){ RD.att=v; renderPanel(); return; }
    if(a==='clear'){ for(let i=rod().slots-1;i>=0;i--){ const c=$('panel').querySelector(`[data-act="rodatt"][data-k="${i}:"]`); if(c) c.click(); } } },true);
  document.addEventListener('input',e=>{ const P=inR(e); if(!P||!e.target.classList.contains('rd-q')) return; RD.q=e.target.value; rdFilter(P); });
  document.addEventListener('keydown',e=>{ if(e.key!=='Escape'||!RD.layer) return; const P=$('panel'); const l=P&&S.tab==='rods'&&P.querySelector('.rd-layer'); if(l&&!l.hidden){ e.stopPropagation(); RD.layer=false; l.hidden=true; } },true); }
const RD_SC='<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 16c3-6 9-9 16-8-2 6-7 10-14 10z"/><path d="M8 13c2 0 4 1 5 3M11 10c2 0 4 1 5 3"/></svg>';
const RD_SW='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 8h14l-3-3M20 16H6l3 3"/></svg>';
