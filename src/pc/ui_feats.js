// =====================================================================
// Feats on PC: groups in a column on the left (each with its count, a bar and what finishing it gives), the chosen group's feats on the
// right (director, 2026-11-29: "why does feats on live build pc look way better than pc test build?"; the live build had this reader,
// the shared page engine dropped it). Built on what the shared page draws (bm_ui04.js groups the tiles under .feat-cat headings): the
// tiles are moved, never copied, so what they show and do stays the same.
// =====================================================================
let FT_CAT=null;
panelStep({ after(){ try{ if(S.tab!=='feats'||!document.body.classList.contains('pch-on')) return; const P=$('panel'), h0=P.querySelector('.feat-cat'), grid=h0&&h0.parentElement; if(!grid||P.querySelector('.ft-rd')) return;
  const heads=[...grid.querySelectorAll(':scope > .feat-cat')], cats=heads.map(h=>{ const cat=h.dataset.cat, tiles=[...grid.querySelectorAll(':scope > .tile')].filter(t=>t.dataset.cat===cat); return {cat,tiles,nd:tiles.filter(t=>t.classList.contains('done')).length}; }).filter(c=>c.tiles.length);
  if(!cats.length) return; const total=cats.reduce((a,c)=>a+c.tiles.length,0), done=cats.reduce((a,c)=>a+c.nd,0);
  if(!FT_CAT||!cats.some(c=>c.cat===FT_CAT)) FT_CAT=(cats.find(c=>c.nd<c.tiles.length)||cats[0]).cat;
  const bar=p=>`<i class="ft-bar"><b style="width:${Math.round(p*100)}%"></b></i>`;
  const rd=document.createElement('div'); rd.className='ft-rd';
  rd.innerHTML=`<nav class="ft-rail" aria-label="Feat groups"><div class="ft-total"><b>${done}</b><span>of ${total} done</span>${bar(done/total)}</div>${cats.map(c=>{ const all=c.nd===c.tiles.length, bt=featBonusText(c.cat);
      return `<button type="button" class="ft-cat${all?' got':''}" data-ftcat="${esc(c.cat)}" aria-pressed="${c.cat===FT_CAT}"><span>${esc(c.cat)}</span><span class="ft-n">${c.nd} / ${c.tiles.length}</span>${bar(c.nd/c.tiles.length)}${bt?`<small>${all?'✓ ':'Finish all: '}${esc(bt)}</small>`:''}</button>`; }).join('')}</nav><section class="ft-main"><h3></h3><div class="ft-goal"></div></section>`;
  grid.parentNode.insertBefore(rd,grid); rd.querySelector('.ft-main').appendChild(grid); heads.forEach(h=>{ h.style.display='none'; });
  /* as on live: no To do / Done tabs (the groups choose what shows), no count strip (the column holds it), no intro line */
  const nav=P.querySelector('.pg08-sheet > .bwx-nav'); if(nav) nav.remove(); const strip=P.querySelector(':scope > .pg08-bar'); if(strip) strip.remove(); P.classList.add('pg08-nobar');
  const body=P.querySelector('.pg08-body')||P; body.querySelectorAll(':scope > .pg08-note, :scope > p.sub').forEach(x=>x.remove());
  ftShow(P,cats); }catch(e){ oops('pc/ui_feats:reader',e); } } });
function ftShow(P,cats){ const c=cats.find(x=>x.cat===FT_CAT)||cats[0], m=P.querySelector('.ft-main'); if(!c||!m) return; const all=c.nd===c.tiles.length, bt=featBonusText(c.cat);
  m.querySelector('h3').innerHTML=`${esc(c.cat)} <span class="ft-n">${c.nd} of ${c.tiles.length} done</span>`;
  const g=m.querySelector('.ft-goal'); g.hidden=!bt; g.classList.toggle('got',all); g.innerHTML=bt?(all?`Finished: <b>${esc(bt)}</b>`:`Finish every feat here for <b>${esc(bt)}</b>`):'';
  for(const x of cats) for(const t of x.tiles) t.style.display=x===c?'':'none';
  P.querySelectorAll('.ft-cat').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ftcat===c.cat)));
  const rail=P.querySelector('.ft-rail'); if(rail){ rail.style.height=''; const room=window.innerHeight-rail.getBoundingClientRect().top-16; if(room>rail.offsetHeight) rail.style.height=room+'px'; } } /* the group column reaches the bottom of the screen (director, 2026-11-30: "fit the whole screen"); the groups share the height */
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('#panel .ft-cat'); if(!b) return; e.stopPropagation(); FT_CAT=b.dataset.ftcat;
  const P=$('panel'), grid=P.querySelector('.ft-main > .grid'); if(!grid) return; const cats=[...P.querySelectorAll('.ft-cat')].map(x=>{ const cat=x.dataset.ftcat, tiles=[...grid.querySelectorAll(':scope > .tile')].filter(t=>t.dataset.cat===cat); return {cat,tiles,nd:tiles.filter(t=>t.classList.contains('done')).length}; });
  ftShow(P,cats); },true);
document.head.insertAdjacentHTML('beforeend',`<style>
body.pch-on #menuov #panel .ft-rd{display:grid;grid-template-columns:270px minmax(0,1fr);gap:20px;align-items:start}
body.pch-on #menuov #panel .ft-rail{display:flex;flex-direction:column;gap:1px;padding:10px 12px;border-radius:16px;background:#0c1626;border:1px solid #ffffff12;position:sticky;top:0}
body.pch-on #menuov #panel .ft-total{display:grid;gap:4px;padding:2px 8px 8px;margin-bottom:4px;border-bottom:1px solid #ffffff14;color:#9fb2c8;font-size:13px}
body.pch-on #menuov #panel .ft-total b{font:800 20px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .ft-cat{display:grid;grid-template-columns:minmax(0,1fr) auto;row-gap:3px;align-items:center;text-align:left;padding:6px 12px;border-radius:11px;border:1px solid transparent;background:none;color:#dbe7f3;font:800 14px var(--display,system-ui);cursor:pointer}
body.pch-on #menuov #panel .ft-cat:hover{background:#ffffff0b}
body.pch-on #menuov #panel .ft-cat[aria-pressed="true"]{background:#1d3150;border-color:#7fb8ff55;color:#fff;box-shadow:inset 3px 0 0 #7fb8ff}
body.pch-on #menuov #panel .ft-cat small{grid-column:1 / -1}
body.pch-on #menuov #panel .ft-cat{position:relative;padding-bottom:9px}
body.pch-on #menuov #panel .ft-cat .ft-bar{position:absolute;left:12px;right:12px;bottom:3px;height:3px}
body.pch-on #menuov #panel .ft-cat small{font:700 11px var(--display,system-ui);color:#8fa6bf;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.pch-on #menuov #panel .ft-cat.got small{color:#7fe3c4}
body.pch-on #menuov #panel .ft-n{font:700 12.5px var(--display,system-ui);color:#9fb2c8}
body.pch-on #menuov #panel .ft-bar{display:block;height:5px;border-radius:5px;background:#ffffff14;overflow:hidden}
body.pch-on #menuov #panel .ft-bar b{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#7fe3c4,#ffd36a)}
body.pch-on #menuov #panel .ft-main h3{margin:2px 2px 10px;font:800 22px var(--display,system-ui);color:#fff;display:flex;align-items:baseline;gap:12px}
body.pch-on #menuov #panel .ft-goal{margin:0 0 12px;padding:10px 14px;border-radius:12px;background:#ffd36a14;border:1px solid #ffd36a44;color:#ffe9b0;font:700 13px var(--display,system-ui)}
body.pch-on #menuov #panel .ft-goal b{color:#ffd36a}
body.pch-on #menuov #panel .ft-goal.got{background:#7fe3c414;border-color:#7fe3c455;color:#bff3e2}
body.pch-on #menuov #panel .ft-goal.got b{color:#7fe3c4}
body.pch-on #menuov #panel .ft-main > .grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important}
body.pch-on #menuov #panel .ft-main > .grid > .tile{padding:16px 18px} body.pch-on #menuov #panel .ft-main > .grid > .tile h4{font-size:20px} body.pch-on #menuov #panel .ft-main > .grid > .tile .meta{font-size:15px} body.pch-on #menuov #panel .ft-main > .grid > .tile .val{font-size:16px!important} body.pch-on #menuov #panel .ft-main > .grid > .tile .prog{margin:10px 0} /* bigger cards, three across at every PC size (director, 2026-11-30) */
body.pch-on #menuov #panel .ft-cat{flex:1 1 auto} /* the groups share the column's height */
</style>`);
