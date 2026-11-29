// =====================================================================
// The Quests page laid out after the director's sketches of 2026-11-28 ("just the layout"; Learn, Find and Help in the second
// arrangement, director: "B: second version"): one title band for every tab (the page's name, Next goal, Waters open, Lessons read), the
// four tabs, and under them a side column with the tab's name and its key number beside the tab's content.
// Goals: the next goal, what is waiting and the voyage in the side column; every water as a card with its picture (the Goals sketch).
// Learn: a search, Expand all and Collapse all, the lesson groups as folding cards, the lessons as buttons; a lesson opens under its group.
// Find: every place as a card, every page in it as one button. Help: a search and the questions in four group cards.
// Built from what the Quests page draws (cw_pages08.js, q8html): the lessons, answers and Go buttons are moved, never copied, so what
// they do and the Quests check (__questsQC) stay the same. The page's structure is written once here; each platform styles it in its
// own file (how it looks on a big screen, on a phone held sideways, in a narrow window).
// =====================================================================
/* each water's picture on a page (the Bounties water layer, the Quests journey): elements matching sel carry the water in data-k and get
   its picture as --th and the class pic. One not drawn yet is drawn here, one at a time and only in a calm moment (as the background queue in
   ar_ember033.js does), and the run ends by itself when all are in or the page is gone */
function waterThumbs(P,tab,sel){ const miss=[...P.querySelectorAll(sel+':not(.pic)')].filter(b=>V3SCENES[b.dataset.k]&&(THUMB_FAIL[b.dataset.k]||0)<2); if(!miss.length) return;
  const b=miss.find(m=>!V3THUMB[m.dataset.k]), calm=G.st==='idle'||G.st==='waiting'||G.st==='rest'||G.st==='event'; /* an event card waiting for an answer is calm too */ if(b&&calm){ const k=b.dataset.k; v3Thumb(k); if(!V3THUMB[k]) THUMB_FAIL[k]=(THUMB_FAIL[k]||0)+1; }
  for(const m of miss){ const u=V3THUMB[m.dataset.k]; if(u){ m.style.setProperty('--th','url('+u+')'); m.classList.add('pic'); } }
  if(b) setTimeout(()=>{ if(P.isConnected&&S.tab===tab&&MENU_OPEN) waterThumbs(P,tab,sel); },calm?60:1500); }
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
    /* "Waiting for you" and its list stay together as one block, so a layout can place them as one */
    { const wl=side.querySelector('.q8-list'), wh=wl&&wl.previousElementSibling; if(wl){ const w=document.createElement('div'); w.className='qp-wait'; side.insertBefore(w,wh&&wh.tagName==='H5'?wh:wl); if(wh&&wh.tagName==='H5') w.appendChild(wh); w.appendChild(wl); } }
    const card=document.createElement('div'); card.className='qp-card qp-jour';
    card.innerHTML=`<div class="qp-ch">${qpSvg('pin',30)}<div><h4>Your journey</h4><p>${open===LOCS.length?'Every water is open.':open+' of '+LOCS.length+' waters open. The Map is where the next one opens.'}</p></div><span class="qp-pill">${qpSvg('check',16)} ${open} / ${LOCS.length} open</span></div>
      <div class="qp-wg">${LOCS.map((L,i)=>{ const o=S.unlocked.includes(L.id), hid=L.name==='Uncharted Waters'; /* an end-game water keeps its secret: no picture until it is charted (cm_waters.js) */ return `<button type="button" class="qp-w${o?' open':''}${hid?' hid':''}"${hid?'':` data-k="${esc(L.id)}"`} data-q8go="map" title="${o?esc(L.name)+': open. Click for the Map.':'Open '+esc(L.name)+' on the Map.'}"><span class="qp-th"></span><span class="qp-wk">${o?qpSvg('check',16):qpSvg('lock',15)}</span><span class="qp-wn"><b>${esc(L.name)}</b>${!o&&i?`<small>${unlockLine(i)} · ${fmtShort(locCost(L))} coins</small>`:''}</span></button>`; }).join('')}</div>`;
    if(jy) jy.replaceWith(card); else main.appendChild(card);
    waterThumbs(P,'quests','.qp-w'); }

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
  { const s=sec('Find'); const main=frame(s,qpSide('find','Find','Every page, and where to find it.'));
    main.querySelectorAll('[data-q8place]').forEach(pl=>{ pl.classList.add('qp-card','qp-place'); const rows=[...pl.querySelectorAll('.q8-fi')], grid=document.createElement('div'); grid.className='qp-fg';
      for(const r of rows){ const go=r.querySelector('[data-q8go]'), b=document.createElement('button'); b.type='button'; b.className='q8-fi qp-fi'; b.dataset.q8k=r.dataset.q8k; if(go){ b.dataset.q8go=go.dataset.q8go; if(go.dataset.q8s) b.dataset.q8s=go.dataset.q8s; }
        b.innerHTML=`<b>${esc((r.querySelector('b')||{}).textContent||'')}</b>${qpSvg('chev',16)}`; grid.appendChild(b); r.remove(); }
      pl.appendChild(grid); const c=Math.min(5,rows.length); pl.style.setProperty('--c',c); pl.style.gridColumn='span '+c; /* a place takes as many of the five columns as it has pages, so the short ones share a row */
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
