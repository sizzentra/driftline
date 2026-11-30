// =====================================================================
// The Feats page, one layout for every platform (PC since 2026-11-29: "why does feats on live build pc look way better"; phones since
// 2026-11-30, director: "Mobile still has the old load out for feats, any chance we can update it to match the pc version?"): the
// groups in a column on the left (each with its count, a bar and what finishing it gives), the chosen group's feats on the right.
// Built on what the shared page draws (bm_ui04.js groups the tiles under .feat-cat headings): the tiles are moved, never copied, so
// what they show and do stays the same. Looks: pc/ui_feats.js (PC), mobile/feats08.js (phones).
// =====================================================================
let FT_CAT=null;
const ftBar=p=>`<i class="ft-bar"><b style="width:${Math.round(p*100)}%"></b></i>`;
panelStep({ after(){ try{ if(S.tab!=='feats') return; const P=$('panel'), h0=P.querySelector('.feat-cat'), grid=h0&&h0.parentElement; if(!grid||P.querySelector('.ft-rd')) return;
  const heads=[...grid.querySelectorAll(':scope > .feat-cat')], cats=heads.map(h=>{ const cat=h.dataset.cat, tiles=[...grid.querySelectorAll(':scope > .tile')].filter(t=>t.dataset.cat===cat); return {cat,tiles,nd:tiles.filter(t=>t.classList.contains('done')).length}; }).filter(c=>c.tiles.length);
  if(!cats.length) return; const total=cats.reduce((a,c)=>a+c.tiles.length,0), done=cats.reduce((a,c)=>a+c.nd,0);
  if(!FT_CAT||!cats.some(c=>c.cat===FT_CAT)) FT_CAT=(cats.find(c=>c.nd<c.tiles.length)||cats[0]).cat;
  const rd=document.createElement('div'); rd.className='ft-rd';
  rd.innerHTML=`<nav class="ft-rail" aria-label="Feat groups"><div class="ft-total"><b>${done}</b><span>of ${total} done</span>${ftBar(done/total)}</div>${cats.map(c=>{ const all=c.nd===c.tiles.length, bt=featBonusText(c.cat);
      return `<button type="button" class="ft-cat${all?' got':''}" data-ftcat="${esc(c.cat)}" aria-pressed="${c.cat===FT_CAT}"><span>${esc(c.cat)}</span><span class="ft-n">${c.nd} / ${c.tiles.length}</span>${ftBar(c.nd/c.tiles.length)}${bt?`<small>${all?'✓ ':'Finish all: '}${esc(bt)}</small>`:''}</button>`; }).join('')}</nav><section class="ft-main"><h3></h3><div class="ft-goal"></div></section>`;
  grid.parentNode.insertBefore(rd,grid); rd.querySelector('.ft-main').appendChild(grid); heads.forEach(h=>{ h.style.display='none'; });
  /* as on live: no To do / Done tabs (the groups choose what shows), no count strip (the column holds it), no intro line */
  const nav=P.querySelector('.pg08-sheet > .bwx-nav'); if(nav) nav.remove(); const strip=P.querySelector(':scope > .pg08-bar'); if(strip) strip.remove(); P.classList.add('pg08-nobar');
  const body=P.querySelector('.pg08-body')||P; body.querySelectorAll(':scope > .pg08-note, :scope > p.sub').forEach(x=>x.remove());
  ftShow(P,cats); }catch(e){ oops('cw_feats_view:reader',e); } } });
function ftShow(P,cats){ const c=cats.find(x=>x.cat===FT_CAT)||cats[0], m=P.querySelector('.ft-main'); if(!c||!m) return; const all=c.nd===c.tiles.length, bt=featBonusText(c.cat);
  m.querySelector('h3').innerHTML=`${esc(c.cat)} <span class="ft-n">${c.nd} of ${c.tiles.length} done</span>`;
  const g=m.querySelector('.ft-goal'); g.hidden=!bt; g.classList.toggle('got',all); g.innerHTML=bt?(all?`Finished: <b>${esc(bt)}</b>`:`Finish every feat here for <b>${esc(bt)}</b>`):'';
  for(const x of cats) for(const t of x.tiles) t.style.display=x===c?'':'none';
  P.querySelectorAll('.ft-cat').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.ftcat===c.cat)));
  const rail=P.querySelector('.ft-rail'); if(rail){ rail.style.height=''; const room=Math.min(window.innerHeight,P.getBoundingClientRect().bottom)-rail.getBoundingClientRect().top-12; rail.style.height=Math.max(160,room)+'px'; } } /* the group column reaches the bottom of the screen (director, 2026-11-30: "fit the whole screen"); where the groups do not fit (phones) the column scrolls */
document.addEventListener('click',e=>{ const b=e.target.closest&&e.target.closest('#panel .ft-cat'); if(!b) return; e.stopPropagation(); FT_CAT=b.dataset.ftcat;
  const P=$('panel'), grid=P.querySelector('.ft-main > .grid'); if(!grid) return; const cats=[...P.querySelectorAll('.ft-cat')].map(x=>{ const cat=x.dataset.ftcat, tiles=[...grid.querySelectorAll(':scope > .tile')].filter(t=>t.dataset.cat===cat); return {cat,tiles,nd:tiles.filter(t=>t.classList.contains('done')).length}; });
  ftShow(P,cats); },true);
