// =====================================================================
// The Quests page on PC, laid out after the director's sketches of 2026-11-28 ("just the layout"; Learn, Find and Help in the second
// arrangement, director: "B: second version"): one title band for every tab (the page's name, Next goal, Waters open, Lessons read), the
// four tabs, and under them a side column with the tab's name and its key number beside the tab's content.
// Goals: the next goal, what is waiting and the voyage in the side column; every water as a card with its picture (the Goals sketch).
// Learn: a search, Expand all and Collapse all, the lesson groups as folding cards, the lessons as buttons; a lesson opens under its group.
// Find: every place as a card, every page in it as one button. Help: a search and the questions in four group cards.
// Built from what the shared page draws (cw_pages08.js, q8html): the lessons, answers and Go buttons are the shared ones, moved, never
// copied, so what they do and the Quests check (__questsQC) stay the same. Phones keep their own layout.
// =====================================================================
const QP_ICON={ goal:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5v1a3 3 0 0 0 3 3M16 6h3v1a3 3 0 0 1-3 3M12 13v4M9 20h6M10 17h4"/>',
  pin:'<path d="M12 21s-6-5.6-6-10.5a6 6 0 0 1 12 0C18 15.4 12 21 12 21z"/><circle cx="12" cy="10.5" r="2.2"/>',
  book:'<path d="M3 5.5c3-1.2 6-1.2 9 .8v13c-3-2-6-2-9-.8zM21 5.5c-3-1.2-6-1.2-9 .8v13c3-2 6-2 9-.8z"/>',
  board:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M8.5 10l1.5 1.5L13 8.5M8.5 16l1.5 1.5 3-3"/>',
  find:'<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
  help:'<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="3.5"/><path d="m6 6 3.5 3.5M18 6l-3.5 3.5M6 18l3.5-3.5M18 18l-3.5-3.5"/>',
  check:'<path d="m5 12.5 4.5 4.5L19 7.5"/>', lock:'<rect x="6" y="11" width="12" height="9" rx="2"/><path d="M9 11V8a3 3 0 0 1 6 0v3"/>',
  chev:'<path d="m9 6 6 6-6 6"/>', down:'<path d="m6 9 6 6 6-6"/>' };
const qpSvg = (k,s=22) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${QP_ICON[k]}</svg>`;
/* what the page remembers while it is redrawn: the open lesson, the folded groups (first visit: all but the first two), the searches */
const QP={ open:null, shut:null, q:'', hq:'' };
const qpRead = () => { const r=Q8.read(); return Q8_LESSONS.filter(l=>r.includes(l[0])).length; };
const qpBar = p => `<span class="qp-bar"><i style="width:${Math.round(Math.max(0,Math.min(1,p))*100)}%"></i></span>`;
function qpSide(icon,name,line,extra){ const a=document.createElement('aside'); a.className='qp-side'; a.innerHTML=`<span class="qp-big">${qpSvg(icon,64)}</span><h3>${esc(name)}</h3><p>${esc(line)}</p>${extra||''}`; return a; }
/* the numbers that change when a lesson is read: the title band, the side column, the group's count */
function qpCounts(P){ const n=qpRead(), N=Q8_LESSONS.length, r=Q8.read();
  P.querySelectorAll('[data-qp="lessons"]').forEach(b=>{ b.textContent=n+' / '+N; }); P.querySelectorAll('[data-qp="lessonbar"]').forEach(i=>{ i.style.width=Math.round(n/N*100)+'%'; });
  P.querySelectorAll('.qp-grp').forEach(g=>{ const ids=[...g.querySelectorAll('[data-q8l]')].map(b=>b.dataset.q8l), c=g.querySelector('.qp-gn'); if(c) c.textContent=ids.filter(id=>r.includes(id)).length+' / '+ids.length; });
  P.querySelectorAll('[data-q8l]').forEach(b=>{ const on=r.includes(b.dataset.q8l); b.classList.toggle('read',on); b.querySelector('.qp-ck').innerHTML=on?qpSvg('check',14):''; }); }

pageDone('quests',function qpLayout(P){ const body=P.querySelector('.pg08-body'), sec=n=>body&&body.querySelector('.q8-sec[data-q8sec="'+n+'"]'); if(!body||!sec('Goals')) return;
  const gl=Q8.goal(), gp=gl.p!=null?Math.max(0,Math.min(1,gl.p)):null, open=LOCS.filter(L=>S.unlocked.includes(L.id)).length, N=Q8_LESSONS.length, nr=qpRead();
  /* the title band, the same on every tab: the engine's strip gives way to it */
  const head=document.createElement('div'); head.className='pg08-bar qp-head';
  head.innerHTML=`<span class="qp-hic">${qpSvg('board',56)}</span><div class="qp-ti"><h3>Quests</h3><p>${esc(PAGE_DESC.quests||'')}</p></div>
    <button type="button" class="qp-st" data-q8goal title="${esc(gl.t)}${gl.tab?'. Click to go there.':''}">${qpSvg('goal',34)}<span><small>Next goal</small><b${!gl.ready&&gp==null?' class="txt"':''}>${gl.ready?'Ready':gp!=null?Math.round(gp*100)+'%':esc(gl.t)}</b>${gp!=null?qpBar(gp):''}</span></button>
    <div class="qp-st">${qpSvg('pin',34)}<span><small>Waters open</small><b>${open} / ${LOCS.length}</b></span></div>
    <div class="qp-st">${qpSvg('book',34)}<span><small>Lessons read</small><b data-qp="lessons">${nr} / ${N}</b><span class="qp-bar"><i data-qp="lessonbar" style="width:${Math.round(nr/N*100)}%"></i></span></span></div>`;
  const bar=P.querySelector(':scope > .pg08-bar'); if(bar) bar.replaceWith(head); else P.insertBefore(head,P.querySelector('.pg08-sheet'));
  const note=body.querySelector(':scope > .pg08-note'); if(note) note.remove();
  const frame=(s,side)=>{ const main=document.createElement('div'); main.className='qp-main'; [...s.children].forEach(c=>{ if(c.tagName!=='H2') main.appendChild(c); }); s.classList.add('qp-sec'); s.append(side,main); return main; };

  /* GOALS: the side column takes the goal, the live event, what waits and the voyage; the journey is every water as a card */
  { const s=sec('Goals'), jy=s.querySelector('.q8-journey'), sail=jy&&jy.lastElementChild, jh=[...s.querySelectorAll('h5')].find(h=>/journey/i.test(h.textContent));
    const side=qpSide('board','Goals','Your next goal, what is waiting for you, and every water on the way.'); const main=frame(s,side);
    [...main.children].forEach(c=>{ if(c!==jy&&c!==jh) side.appendChild(c); }); if(sail){ sail.classList.add('qp-sail'); side.appendChild(sail); } if(jh) jh.remove();
    const card=document.createElement('div'); card.className='qp-card qp-jour';
    card.innerHTML=`<div class="qp-ch">${qpSvg('pin',30)}<div><h4>Your journey</h4><p>${open===LOCS.length?'Every water is open.':open+' of '+LOCS.length+' waters open. The Map is where the next one opens.'}</p></div><span class="qp-pill">${qpSvg('check',16)} ${open} / ${LOCS.length} open</span></div>
      <div class="qp-wg">${LOCS.map((L,i)=>{ const o=S.unlocked.includes(L.id), hid=L.name==='Uncharted Waters'; /* an end-game water keeps its secret: no picture until it is charted (cm_waters.js) */ return `<button type="button" class="qp-w${o?' open':''}${hid?' hid':''}"${hid?'':` data-k="${esc(L.id)}"`} data-q8go="map" title="${o?esc(L.name)+': open. Click for the Map.':'Open '+esc(L.name)+' on the Map.'}"><span class="qp-th"></span><span class="qp-wk">${o?qpSvg('check',16):qpSvg('lock',15)}</span><span class="qp-wn"><b>${esc(L.name)}</b>${!o&&i?`<small>${unlockLine(i)} · ${fmtShort(locCost(L))} coins</small>`:''}</span></button>`; }).join('')}</div>`;
    if(jy) jy.replaceWith(card); else main.appendChild(card);
    pcThumbs(P,'quests','.qp-w'); }

  /* LEARN: the groups fold; a lesson button opens the shared lesson (its details) under the group, which marks it read */
  { const s=sec('Learn'), groups=[...new Set(Q8_LESSONS.map(l=>l[1]))]; if(!QP.shut) QP.shut=new Set(groups.slice(2));
    const side=qpSide('book','Learn','Fishing guides and how the game works.',`<div class="qp-card qp-prog"><small>Progress</small><b><span data-qp="lessons">${nr} / ${N}</span> lessons read</b><span class="qp-bar"><i data-qp="lessonbar" style="width:${Math.round(nr/N*100)}%"></i></span></div>`);
    const main=frame(s,side), intro=main.querySelector('.q8-intro'); if(intro) intro.remove();
    const tools=document.createElement('div'); tools.className='qp-tools'; tools.innerHTML=`<input class="qp-q" type="search" placeholder="Search lessons…" aria-label="Search the lessons" autocomplete="off"><button type="button" class="btn alt sm" data-qp-all="open">Expand all</button><button type="button" class="btn alt sm" data-qp-all="shut">Collapse all</button>`;
    const hs=[...main.querySelectorAll(':scope > h5')], wrap=document.createElement('div'); wrap.className='qp-grps';
    for(const h of hs){ const g=h.textContent.trim(), box=h.nextElementSibling, ds=box?[...box.querySelectorAll('details[data-q8id]')]:[], el=document.createElement('section'); el.className='qp-grp'+(QP.shut.has(g)?' shut':''); el.dataset.g=g;
      el.innerHTML=`<button type="button" class="qp-gh" aria-expanded="${!QP.shut.has(g)}">${qpSvg('down',18)}<b>${esc(g)}</b><span class="qp-gn"></span></button><div class="qp-lg" style="--n:${Math.max(4,ds.length)}">${ds.map(d=>{ const L=Q8_LESSONS.find(l=>l[0]===d.dataset.q8id)||[]; return `<button type="button" class="qp-l" data-q8l="${esc(d.dataset.q8id)}" aria-expanded="false" title="${esc(q8dev(L[3]||''))}"><span class="qp-ck"></span><b>${esc(q8dev(L[2]||''))}</b>${qpSvg('chev',16)}</button>`; }).join('')}</div><div class="qp-rd"></div><div class="qp-store" hidden></div>`;
      ds.forEach(d=>{ d.open=false; el.lastChild.appendChild(d); }); wrap.appendChild(el); h.remove(); if(box) box.remove(); }
    const none=document.createElement('p'); none.className='meta qp-none'; none.hidden=true; none.textContent='No lesson matches that. Try fewer words.';
    main.append(tools,wrap,none); qpCounts(P);
    if(QP.open){ const d=wrap.querySelector('details[data-q8id="'+QP.open+'"]'); if(d) qpLesson(P,QP.open,true); }
    if(QP.q){ tools.firstChild.value=QP.q; qpFilter(P); } }

  /* FIND: each place is a card; each row of the shared list becomes one button that keeps its Go button's target */
  { const s=sec('Find'); const main=frame(s,qpSide('find','Find','Every page, and where it lives in the header.'));
    main.querySelectorAll('[data-q8place]').forEach(pl=>{ pl.classList.add('qp-card','qp-place'); const rows=[...pl.querySelectorAll('.q8-fi')], grid=document.createElement('div'); grid.className='qp-fg';
      for(const r of rows){ const go=r.querySelector('[data-q8go]'), b=document.createElement('button'); b.type='button'; b.className='q8-fi qp-fi'; b.dataset.q8k=r.dataset.q8k; if(go){ b.dataset.q8go=go.dataset.q8go; if(go.dataset.q8s) b.dataset.q8s=go.dataset.q8s; }
        b.innerHTML=`<b>${esc((r.querySelector('b')||{}).textContent||'')}</b>${qpSvg('chev',16)}`; grid.appendChild(b); r.remove(); }
      pl.appendChild(grid); const c=Math.min(4,rows.length); pl.style.setProperty('--c',c); pl.style.gridColumn='span '+c; /* a place takes as many of the four columns as it has pages, so the short ones share a row */
      const h=pl.querySelector('h5'); if(h) h.textContent=h.textContent.replace(/^Header · /,''); });
    const f=main.querySelector('.q8-filter'); if(f) f.placeholder='Search for a page, a shop or a thing to do…'; }

  /* HELP: a search, then the questions in their four groups (the groups are the shared list's fifth field) */
  { const s=sec('Help'), ds=[...s.querySelectorAll('details.q8-faq')];
    const side=qpSide('help','Help','Answers to common questions.',`<div class="qp-card qp-prog"><b>${ds.length} questions</b></div>`); const main=frame(s,side); main.innerHTML='';
    const cats=[...new Set(Q8_HELP.map(h=>h[4]))], grid=document.createElement('div'); grid.className='qp-hg';
    for(const c of cats){ const card=document.createElement('section'); card.className='qp-card qp-hc'; card.innerHTML=`<h4>${esc(c)}</h4><div class="qp-store" hidden></div>`; Q8_HELP.forEach((h,i)=>{ if(h[4]===c&&ds[i]) card.insertBefore(ds[i],card.lastChild); }); grid.appendChild(card); }
    const q=document.createElement('input'); q.className='qp-q qp-hq'; q.type='search'; q.placeholder='What do you need help with?'; q.setAttribute('aria-label','Search the help'); q.autocomplete='off';
    const none=document.createElement('p'); none.className='meta qp-none'; none.hidden=true; none.textContent='No answer matches that. The search button in the header looks through the whole game.';
    main.append(q,grid,none); if(QP.hq){ q.value=QP.hq; qpFilter(P); } }
});
/* open one lesson under its group (closing any other), or close it again */
function qpLesson(P,id,force){ const d=P.querySelector('.qp-sec details[data-q8id="'+id+'"]'); if(!d) return; const on=force||!d.open;
  P.querySelectorAll('.qp-rd details[data-q8id]').forEach(x=>{ if(x!==d){ x.open=false; x.closest('.qp-grp').querySelector('.qp-store').appendChild(x); } }); P.querySelectorAll('[data-q8l]').forEach(b=>b.setAttribute('aria-expanded',String(on&&b.dataset.q8l===id)));
  const g0=d.closest('.qp-grp'); g0.querySelector(on?'.qp-rd':'.qp-store').appendChild(d); d.open=on; QP.open=on?id:null; if(on){ const g=d.closest('.qp-grp'); if(g&&g.classList.contains('shut')) qpFold(g,false); } }
function qpFold(g,shut){ g.classList.toggle('shut',shut); g.querySelector('.qp-gh').setAttribute('aria-expanded',String(!shut)); if(shut) QP.shut.add(g.dataset.g); else QP.shut.delete(g.dataset.g); }
/* the searches: every word must appear in the lesson (title, line, text) or the question (and its answer) */
function qpFilter(P){ const words=s=>s.trim().toLowerCase().split(/\s+/).filter(Boolean), hit=(t,w)=>w.every(x=>t.includes(x));
  const ls=P.querySelector('.qp-sec[data-q8sec="Learn"]'); if(ls){ const w=words(QP.q); let any=0; ls.classList.toggle('qp-searching',!!w.length);
    ls.querySelectorAll('.qp-grp').forEach(g=>{ let n=0; g.querySelectorAll('[data-q8l]').forEach(b=>{ const L=Q8_LESSONS.find(l=>l[0]===b.dataset.q8l)||[], on=!w.length||hit((L[2]+' '+L[3]+' '+String(L[4]).replace(/<[^>]+>/g,'')).toLowerCase(),w); b.hidden=!on; if(on) n++; }); g.hidden=!n; any+=n; });
    const no=ls.querySelector('.qp-none'); if(no) no.hidden=!!any; }
  const hs=P.querySelector('.qp-sec[data-q8sec="Help"]'); if(hs){ const w=words(QP.hq); let any=0;
    /* a question that does not match waits in the card's hidden store (a shared rule shows every answer block, so hiding it in place does nothing); the list order is the help list's */
    hs.querySelectorAll('.qp-hc').forEach(c=>{ let n=0; const st=c.querySelector('.qp-store'), all=[...c.querySelectorAll('details')].sort((a,b)=>Q8_HELP.findIndex(h=>a.textContent.includes(q8dev(h[0])))-Q8_HELP.findIndex(h=>b.textContent.includes(q8dev(h[0]))));
      for(const d of all){ const on=!w.length||hit(d.textContent.toLowerCase(),w); if(on){ c.insertBefore(d,st); n++; } else st.appendChild(d); } c.hidden=!n; any+=n; });
    const no=hs.querySelector('.qp-none'); if(no) no.hidden=!!any; } }
{ const inQ=e=>{ const P=$('panel'); return P&&S.tab==='quests'&&P.contains(e.target)&&P.querySelector('.qp-head')?P:null; };
  document.addEventListener('click',e=>{ const P=inQ(e); if(!P) return;
    const l=e.target.closest('[data-q8l]'); if(l){ e.stopPropagation(); qpLesson(P,l.dataset.q8l); return; }
    const g=e.target.closest('.qp-gh'); if(g){ e.stopPropagation(); const box=g.parentNode; qpFold(box,!box.classList.contains('shut')); return; }
    const a=e.target.closest('[data-qp-all]'); if(a){ e.stopPropagation(); P.querySelectorAll('.qp-grp').forEach(x=>qpFold(x,a.dataset.qpAll==='shut')); } });
  document.addEventListener('input',e=>{ const P=inQ(e); if(!P||!e.target.classList.contains('qp-q')) return; if(e.target.classList.contains('qp-hq')) QP.hq=e.target.value; else QP.q=e.target.value; qpFilter(P); });
  /* a lesson opened is marked read by the shared page (cw_pages08.js); the numbers here follow */
  document.addEventListener('toggle',e=>{ const d=e.target; if(!(d instanceof HTMLDetailsElement)||!d.dataset.q8id) return; const P=$('panel'); if(P&&P.contains(d)&&P.querySelector('.qp-head')) setTimeout(()=>qpCounts(P),0); },true); }
document.head.insertAdjacentHTML('beforeend',`<style>
body.pch-on #menuov #panel .qp-head{display:flex;align-items:center;gap:22px;padding:16px 24px;border:1px solid var(--line);border-radius:18px;background:#0e1a2c}
body.pch-on #menuov #panel .qp-hic{flex:0 0 auto;color:#7fe3c4;display:grid}
body.pch-on #menuov #panel .qp-ti{flex:1 1 auto;min-width:0}
body.pch-on #menuov #panel .qp-ti h3{margin:0;font:800 40px/1.1 var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .qp-ti p{margin:4px 0 0;font-size:16px;color:#cfd9e4}
body.pch-on #menuov #panel .qp-st{flex:0 1 260px;min-width:0;display:flex;align-items:center;gap:14px;padding:12px 18px;border:1px solid var(--line);border-radius:14px;background:#0a1424;color:#ffd36a;text-align:left;font:inherit}
body.pch-on #menuov #panel button.qp-st{cursor:pointer}
body.pch-on #menuov #panel button.qp-st:hover{border-color:#7fe3c4}
body.pch-on #menuov #panel .qp-st:focus-visible,body.pch-on #menuov #panel .qp-l:focus-visible,body.pch-on #menuov #panel .qp-gh:focus-visible,body.pch-on #menuov #panel .qp-fi:focus-visible,body.pch-on #menuov #panel .qp-w:focus-visible{outline:3px solid #7fe3c4;outline-offset:2px}
body.pch-on #menuov #panel .qp-st > span{flex:1 1 auto;min-width:0;display:flex;flex-direction:column;gap:2px}
body.pch-on #menuov #panel .qp-st small{font:700 15px var(--display,system-ui);color:#cfd9e4}
body.pch-on #menuov #panel .qp-st b{font:800 28px/1.1 var(--display,system-ui);color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.pch-on #menuov #panel .qp-bar{display:block;height:8px;margin-top:4px;border-radius:4px;background:#0a1220;border:1px solid var(--line);overflow:hidden}
body.pch-on #menuov #panel .qp-bar i{display:block;height:100%;background:linear-gradient(90deg,#3fd0b5,#7fe3c4)}
body.pch-on #menuov #panel .q8-sec.qp-sec{grid-template-columns:240px minmax(0,1fr);gap:18px;align-items:start}
body.pch-on #menuov #panel .q8-sec.qp-sec:not([style*="display: none"]){display:grid}
body.pch-on #menuov #panel .qp-side{position:sticky;top:0;display:flex;flex-direction:column;gap:12px}
body.pch-on #menuov #panel .qp-big{color:#7fe3c4;display:grid}
body.pch-on #menuov #panel .qp-side h3{margin:0;font:800 22px/1.15 var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .qp-side > p{margin:0;font-size:15px;color:#cfd9e4}
body.pch-on #menuov #panel .qp-side h5{margin:6px 0 0;font-size:14px}
body.pch-on #menuov #panel .qp-side .tile{margin:0!important}
body.pch-on #menuov #panel .qp-side .q8-row{flex-wrap:wrap;gap:8px}
body.pch-on #menuov #panel .qp-side .q8-list{display:flex;flex-direction:column;gap:8px}
body.pch-on #menuov #panel .qp-sail{padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:#0a1424}
body.pch-on #menuov #panel .qp-card{padding:14px 16px;border:1px solid var(--line);border-radius:16px;background:#0e1a2c}
body.pch-on #menuov #panel .qp-prog{display:flex;flex-direction:column;gap:4px}
body.pch-on #menuov #panel .qp-prog small{font:700 13px var(--display,system-ui);color:#cfd9e4}
body.pch-on #menuov #panel .qp-prog b{font:800 16px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .qp-main{min-width:0;display:flex;flex-direction:column;gap:12px}
body.pch-on #menuov #panel .qp-ch{display:flex;align-items:center;gap:14px;margin-bottom:12px;color:#7fe3c4}
body.pch-on #menuov #panel .qp-ch > div{flex:1 1 auto;min-width:0}
body.pch-on #menuov #panel .qp-ch h4{margin:0;font:800 22px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .qp-ch p{margin:2px 0 0;font-size:15px;color:#cfd9e4}
body.pch-on #menuov #panel .qp-pill{flex:0 0 auto;display:flex;align-items:center;gap:8px;padding:6px 16px;border:1px solid #ffd36a;border-radius:999px;font:800 16px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .qp-pill svg{color:#7fe3c4}
body.pch-on #menuov #panel .qp-wg{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:10px}
body.pch-on #menuov #panel .qp-w{display:flex;align-items:center;gap:12px;min-height:92px;padding:0 10px 0 0;border:1px solid var(--line);border-radius:12px;background:#0a1424;color:#fff;font:inherit;text-align:left;cursor:pointer;overflow:hidden}
body.pch-on #menuov #panel .qp-w:hover{border-color:#7fe3c4}
body.pch-on #menuov #panel .qp-th{flex:0 0 132px;align-self:stretch;background:#13233a var(--th,none) center 62%/cover}
body.pch-on #menuov #panel .qp-w:not(.open) .qp-th{filter:grayscale(.85) brightness(.55)}
body.pch-on #menuov #panel .qp-wk{flex:0 0 26px;width:26px;height:26px;display:grid;place-items:center;border-radius:50%;background:#16324a;color:#97abc2}
body.pch-on #menuov #panel .qp-w.open .qp-wk{background:#2bb673;color:#fff}
body.pch-on #menuov #panel .qp-wn{min-width:0;display:flex;flex-direction:column;gap:1px}
body.pch-on #menuov #panel .qp-wn b{font:800 15px/1.2 var(--display,system-ui)}
body.pch-on #menuov #panel .qp-w:not(.open) .qp-wn b{color:#cfd9e4}
body.pch-on #menuov #panel .qp-wn small{font-size:12px;line-height:1.25;color:#97abc2;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;overflow:hidden}
body.pch-on #menuov #panel .qp-st b.txt{font-size:16px;line-height:1.25;white-space:normal;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:2}
body.pch-on #menuov #panel .qp-tools{display:flex;align-items:center;gap:10px}
body.pch-on #menuov #panel .qp-q,body.pch-on #menuov #panel .qp-sec .q8-filter{flex:0 1 520px;width:100%;max-width:520px;min-height:40px;margin:0;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:#0a1424;color:#fff;font-size:15px}
body.pch-on #menuov #panel .qp-main > .qp-q,body.pch-on #menuov #panel .qp-main > .q8-filter{flex:0 0 auto}
body.pch-on #menuov #panel .qp-tools .qp-q{margin-right:auto}
body.pch-on #menuov #panel .qp-grps{display:flex;flex-direction:column;gap:10px}
body.pch-on #menuov #panel .qp-grp{border:1px solid var(--line);border-radius:14px;background:#0e1a2c;padding:4px 12px}
body.pch-on #menuov #panel .qp-grp[hidden],body.pch-on #menuov #panel .qp-l[hidden],body.pch-on #menuov #panel .qp-fi[hidden],body.pch-on #menuov #panel .qp-hc[hidden]{display:none}
body.pch-on #menuov #panel .qp-gh{width:100%;display:flex;align-items:center;gap:10px;min-height:42px;padding:0 4px;border:0;background:none;color:#fff;font:inherit;cursor:pointer;text-align:left}
body.pch-on #menuov #panel .qp-gh svg{color:#97abc2;transition:transform .15s}
body.pch-on #menuov #panel .qp-grp.shut .qp-gh svg{transform:rotate(-90deg)}
body.pch-on #menuov #panel .qp-gh b{flex:1 1 auto;font:800 18px var(--display,system-ui)}
body.pch-on #menuov #panel .qp-gn{font:800 15px var(--display,system-ui);color:#cfd9e4}
body.pch-on #menuov #panel .qp-lg{display:grid;grid-template-columns:repeat(auto-fill,minmax(max(190px,calc((100% - (var(--n) - 1)*10px)/var(--n))),1fr));gap:10px;padding:2px 0 10px}
body.pch-on #menuov #panel .qp-grp.shut .qp-lg,body.pch-on #menuov #panel .qp-grp.shut .qp-rd{display:none}
body.pch-on #menuov #panel .qp-searching .qp-grp.shut .qp-lg{display:grid}
body.pch-on #menuov #panel .qp-l{display:flex;align-items:center;gap:10px;min-height:42px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:#0a1424;color:#fff;font:inherit;text-align:left;cursor:pointer}
body.pch-on #menuov #panel .qp-l:hover,body.pch-on #menuov #panel .qp-l[aria-expanded="true"]{border-color:#7fe3c4}
body.pch-on #menuov #panel .qp-l[aria-expanded="true"]{background:#123049}
body.pch-on #menuov #panel .qp-l b{flex:1 1 auto;min-width:0;font:700 15px/1.2 var(--display,system-ui)}
body.pch-on #menuov #panel .qp-l > svg,body.pch-on #menuov #panel .qp-fi > svg{flex:0 0 auto;color:#97abc2}
body.pch-on #menuov #panel .qp-ck{flex:0 0 20px;width:20px;height:20px;display:grid;place-items:center;border:2px solid #97abc2;border-radius:50%}
body.pch-on #menuov #panel .qp-l.read .qp-ck{border-color:#2bb673;background:#2bb673;color:#fff}
body.pch-on #menuov #panel .qp-store{display:none} /* the closed lessons wait here (a shared rule shows every lesson block); the open one moves into .qp-rd */
body.pch-on #menuov #panel .qp-rd details[open]{margin:0 0 10px!important;padding:12px 16px!important;border:1px solid #7fe3c4!important;border-radius:12px;background:#0a1424}
body.pch-on #menuov #panel .qp-rd details > summary{display:none}
body.pch-on #menuov #panel .qp-rd .q8-body{font-size:15px;line-height:1.5;margin:0 0 10px;padding:0}
body.pch-on #menuov #panel .qp-rd .q8-lesson > .btn{margin:0}
body.pch-on #menuov #panel .qp-l[aria-expanded="true"] > svg{transform:rotate(90deg);color:#7fe3c4}
body.pch-on #menuov #panel .q8-place.qp-place{display:block}
body.pch-on #menuov #panel .qp-place h5{margin:0 0 10px;font-size:16px;color:#fff}
body.pch-on #menuov #panel .qp-fg{display:grid;grid-template-columns:repeat(var(--c,4),minmax(0,1fr));gap:8px}
body.pch-on #menuov #panel .qp-fi{display:flex;align-items:center;gap:8px;min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:#0a1424;color:#fff;font:inherit;text-align:left;cursor:pointer}
body.pch-on #menuov #panel .qp-fi:hover{border-color:#7fe3c4}
body.pch-on #menuov #panel .qp-fi b{flex:1 1 auto;min-width:0;font:700 15px/1.2 var(--display,system-ui)}
body.pch-on #menuov #panel .qp-sec .q8-find{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));grid-auto-flow:row dense;gap:10px}
body.pch-on #menuov #panel .qp-sec .q8-none{grid-column:1 / -1}
body.pch-on #menuov #panel .qp-hg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;align-items:start}
body.pch-on #menuov #panel .qp-hc{display:flex;flex-direction:column;gap:8px}
body.pch-on #menuov #panel .qp-hc h4{margin:0 0 4px;font:800 20px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .qp-hc details{margin:0!important;border-radius:10px}
body.pch-on #menuov #panel .qp-hc summary{min-height:40px}
body.pch-on #menuov #panel .qp-hc .q8-st b{font-size:15px}
@media (max-width:1500px){
body.pch-on #menuov #panel .qp-head{gap:14px;padding:12px 16px}
body.pch-on #menuov #panel .qp-hic svg{width:44px;height:44px}
body.pch-on #menuov #panel .qp-ti h3{font-size:30px}
body.pch-on #menuov #panel .qp-ti p{font-size:14px}
body.pch-on #menuov #panel .qp-st{flex-basis:210px;padding:9px 13px;gap:10px}
body.pch-on #menuov #panel .qp-st > svg{width:28px;height:28px}
body.pch-on #menuov #panel .qp-st b{font-size:22px}
body.pch-on #menuov #panel .qp-st small{font-size:13px}
body.pch-on #menuov #panel .q8-sec.qp-sec{grid-template-columns:200px minmax(0,1fr);gap:14px}
body.pch-on #menuov #panel .qp-big svg{width:48px;height:48px}
body.pch-on #menuov #panel .qp-wg{grid-template-columns:repeat(4,minmax(0,1fr))}
body.pch-on #menuov #panel .qp-th{flex-basis:96px}
body.pch-on #menuov #panel .qp-st b.txt{font-size:14px}
}
@media (max-width:1100px){
body.pch-on #menuov #panel .qp-ti p,body.pch-on #menuov #panel .qp-hic{display:none}
body.pch-on #menuov #panel .qp-st{flex-basis:170px}
body.pch-on #menuov #panel .q8-sec.qp-sec{grid-template-columns:minmax(0,1fr)}
body.pch-on #menuov #panel .qp-side{position:static}
body.pch-on #menuov #panel .qp-big,body.pch-on #menuov #panel .qp-side > p,body.pch-on #menuov #panel .qp-side > h3,body.pch-on #menuov #panel .qp-side > .qp-prog{display:none} /* the band above already names the page and counts the lessons */
body.pch-on #menuov #panel .qp-hg{grid-template-columns:minmax(0,1fr)}
body.pch-on #menuov #panel .qp-wg{grid-template-columns:repeat(auto-fill,minmax(230px,1fr))}
body.pch-on #menuov #panel .qp-sec .q8-find{grid-template-columns:minmax(0,1fr)}
body.pch-on #menuov #panel .q8-place.qp-place{grid-column:1 / -1!important}
body.pch-on #menuov #panel .qp-fg{grid-template-columns:repeat(auto-fill,minmax(170px,1fr))}
}
</style>`);
