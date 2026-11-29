// =====================================================================
// Phones and tablets, round 8: QUESTS (director, 2026-11-18: "goal shouldn't be on the top header ... rework goal into its own side
// panel tab called Quests which should feature objectives, tutorials, and help to the fisher. Organize that part flawlessly, make sure
// there's a lot to learn there, and also direction to find!").
// A side-panel section (first in the list) with one page in four parts:
//  - GOALS: your next goal (what to do, how close you are, a Show me button that takes you there), anything waiting to be claimed,
//    a live event if one is on, and your journey through the waters to Set sail again.
//  - LEARN: short lessons in seven groups, from casting to prestige. Each opens in place, says what it is and how to use it, and has
//    a Take me there button. Lessons you have read get a tick; the strip counts them.
//  - FIND: where everything lives ("Side panel > Upgrades > Rods"), with a filter box and a Go button on every line.
//  - HELP: the questions players ask most, answered plainly, each with the button that fixes it.
// Every number in the lessons comes from the game's own rules (the same text the game uses elsewhere). Android + iPhone + tablets.
// =====================================================================
/* The Quests page itself (lessons, Find, Help, goals, Show me) is shared since PC Reborn: src/cw_pages08.js. What stays here is how phones show it. */
document.head.insertAdjacentHTML('beforeend',`<style>
html body.phone-land #menuov #panel.pg08[data-pg-tab="quests"] .q8-sec > h2,html body.phone-app #menuov #panel.pg08[data-pg-tab="quests"] .q8-sec > h2{display:none!important}
</style>`);
/* The director's Quests layout on phones (cw_quests_view.js builds it; the mockup docs/reference/ui_layouts/quests_phone_mockup.png, director:
   "Yes, build it"): a slim title band with the three numbers beside the name, the tabs, then the tab's content in one column. The side column
   gives way: the band already names the page and counts the lessons; only the Goals tab's own content (the goal, what waits, the voyage) stays,
   above the journey. Lessons three across, water cards four across (two in a narrow window), Help's groups one under another. */
{ const Q=(sel,css)=>sel.split(',').map(s=>'html body.phone-land #menuov #panel '+s.trim()+',html body.phone-app #menuov #panel '+s.trim()).join(',')+'{'+css+'}';
  document.head.insertAdjacentHTML('beforeend','<style>'+[
  Q('.qp-head','display:flex;align-items:center;gap:6px;padding:5px 10px;border:1px solid var(--line);border-radius:12px;background:#0e1a2c;flex-wrap:nowrap;min-width:0'),
  Q('.qp-hic,.qp-ti p','display:none'),
  Q('.qp-ti','flex:0 0 auto;margin-right:auto'),
  Q('button.qp-st','flex:0 1 auto;min-width:60px'),
  Q('.qp-ti h3','margin:0;font:800 20px/1.1 var(--display,system-ui);color:#fff'),
  Q('.qp-st','flex:0 1 auto;min-width:0;display:flex;align-items:center;gap:6px;padding:3px 9px;border:1px solid var(--line);border-radius:10px;background:#0a1424;color:#ffd36a;font:inherit;text-align:left'),
  Q('.qp-st > svg','width:16px;height:16px;flex:0 0 auto'),
  Q('.qp-st > span','display:flex;align-items:center;gap:6px;min-width:0'),
  Q('.qp-st small','font:700 11px var(--display,system-ui);color:#cfd9e4;white-space:nowrap'),
  Q('.qp-st b','font:800 14px var(--display,system-ui);color:#fff;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:150px'),
  Q('.qp-st b.txt','font-size:12px'),
  Q('div.qp-st','flex:0 0 auto'), /* the counts never shrink; the goal's words give way first */
  Q('.qp-st .qp-bar','display:none'),
  Q('.qp-sec:not([data-q8sec="Goals"]) > .qp-side','display:none'),
  Q('.qp-side .q8-goal','display:grid!important;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;align-items:center;padding:8px 12px!important'),
  Q('.qp-side .q8-goal > *','grid-column:1'),
  Q('.qp-side .q8-goal > .btn','grid-column:2;grid-row:1 / span 4;margin:0'),
  Q('.qp-bar','display:block;width:40px;height:5px;border-radius:3px;background:#0a1220;border:1px solid var(--line);overflow:hidden;flex:0 0 auto'),
  Q('.qp-bar i','display:block;height:100%;background:linear-gradient(90deg,#3fd0b5,#7fe3c4)'),
  Q('.q8-sec.qp-sec:not([style*="display: none"])','display:flex;flex-direction:column;gap:8px'),
  Q('.qp-side','display:flex;flex-direction:column;gap:6px'),
  Q('.qp-big,.qp-side > h3,.qp-side > p,.qp-side > .qp-prog','display:none'),
  Q('.qp-side .tile','margin:0!important'),
  Q('.qp-side h5','margin:2px 0 0'),
  Q('.qp-side .q8-list','display:grid;grid-template-columns:repeat(auto-fill,minmax(220px,1fr));gap:6px'),
  Q('.qp-sail','padding:6px 10px;border:1px solid var(--line);border-radius:10px;background:#0a1424'),
  Q('.qp-main','min-width:0;display:flex;flex-direction:column;gap:8px'),
  Q('.qp-card','padding:8px 10px;border:1px solid var(--line);border-radius:12px;background:#0e1a2c'),
  Q('.qp-ch','display:flex;align-items:center;gap:8px;margin-bottom:6px;color:#7fe3c4'),
  Q('.qp-ch > svg','width:20px;height:20px;flex:0 0 auto'),
  Q('.qp-ch > div','flex:1 1 auto;min-width:0'),
  Q('.qp-ch h4','margin:0;font:800 15px var(--display,system-ui);color:#fff'),
  Q('.qp-ch p','margin:0;font-size:12px;color:#cfd9e4'),
  Q('.qp-pill','flex:0 0 auto;display:flex;align-items:center;gap:4px;padding:2px 9px;border:1px solid #ffd36a;border-radius:999px;font:800 12px var(--display,system-ui);color:#fff'),
  Q('.qp-pill svg','width:12px;height:12px;color:#7fe3c4'),
  Q('.qp-wg','display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px'),
  Q('.qp-w','display:flex;align-items:center;gap:6px;min-height:46px;padding:0 6px 0 0;border:1px solid var(--line);border-radius:9px;background:#0a1424;color:#fff;font:inherit;text-align:left;overflow:hidden'),
  Q('.qp-th','flex:0 0 52px;align-self:stretch;background:#13233a var(--th,none) center 62%/cover'),
  Q('.qp-w:not(.open) .qp-th','filter:grayscale(.85) brightness(.55)'),
  Q('.qp-wk','flex:0 0 18px;width:18px;height:18px;display:grid;place-items:center;border-radius:50%;background:#16324a;color:#97abc2'),
  Q('.qp-wk svg','width:11px;height:11px'),
  Q('.qp-w.open .qp-wk','background:#2bb673;color:#fff'),
  Q('.qp-wn','min-width:0;display:flex;flex-direction:column'),
  Q('.qp-wn b','font:800 12px/1.15 var(--display,system-ui)'),
  Q('.qp-w:not(.open) .qp-wn b','color:#cfd9e4'),
  Q('.qp-wn small','display:none'),
  Q('.qp-tools','display:flex;align-items:center;gap:6px'),
  Q('.qp-q,.qp-sec .q8-filter','flex:1 1 auto;width:100%;min-width:0;min-height:36px;margin:0;padding:0 12px;border-radius:999px;border:1px solid var(--line);background:#0a1424;color:#fff;font-size:14px'),
  Q('.qp-main > .qp-q,.qp-main > .q8-filter','flex:0 0 auto'),
  Q('.qp-tools .btn','flex:0 0 auto;white-space:nowrap'),
  Q('.qp-grps','display:flex;flex-direction:column;gap:6px'),
  Q('.qp-grp','border:1px solid var(--line);border-radius:12px;background:#0e1a2c;padding:2px 8px'),
  Q('.qp-grp[hidden],.qp-l[hidden],.qp-fi[hidden],.qp-hc[hidden]','display:none'),
  Q('.qp-gh','width:100%;display:flex;align-items:center;gap:8px;min-height:36px;padding:0 2px;border:0;background:none;color:#fff;font:inherit;text-align:left'),
  Q('.qp-gh svg','color:#97abc2;transition:transform .15s'),
  Q('.qp-grp.shut .qp-gh svg','transform:rotate(-90deg)'),
  Q('.qp-gh b','flex:1 1 auto;font:800 15px var(--display,system-ui)'),
  Q('.qp-gn','font:800 13px var(--display,system-ui);color:#cfd9e4'),
  Q('.qp-lg','display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;padding:0 0 8px'),
  Q('.qp-grp.shut .qp-lg,.qp-grp.shut .qp-rd,.qp-store','display:none'),
  Q('.qp-searching .qp-grp.shut .qp-lg','display:grid'),
  Q('.qp-l','display:flex;align-items:center;gap:6px;min-height:38px;padding:0 8px;border:1px solid var(--line);border-radius:9px;background:#0a1424;color:#fff;font:inherit;text-align:left'),
  Q('.qp-l[aria-expanded="true"]','border-color:#7fe3c4;background:#123049'),
  Q('.qp-l b','flex:1 1 auto;min-width:0;font:700 13px/1.15 var(--display,system-ui)'),
  Q('.qp-l > svg,.qp-fi > svg','flex:0 0 auto;width:14px;height:14px;color:#97abc2'),
  Q('.qp-l[aria-expanded="true"] > svg','transform:rotate(90deg);color:#7fe3c4'),
  Q('.qp-ck','flex:0 0 16px;width:16px;height:16px;display:grid;place-items:center;border:2px solid #97abc2;border-radius:50%'),
  Q('.qp-ck svg','width:10px;height:10px'),
  Q('.qp-l.read .qp-ck','border-color:#2bb673;background:#2bb673;color:#fff'),
  Q('.qp-rd details[open]','margin:0 0 8px!important;padding:8px 12px!important;border:1px solid #7fe3c4!important;border-radius:10px;background:#0a1424'),
  Q('.qp-rd details > summary','display:none'),
  Q('.qp-rd .q8-body','font-size:14px;line-height:1.45;margin:0 0 8px;padding:0'),
  Q('.qp-rd .q8-lesson > .btn','margin:0'),
  Q('.qp-sec .q8-find','display:flex;flex-direction:column;gap:6px'),
  Q('.q8-place.qp-place','display:block;grid-column:auto!important'),
  Q('.qp-place h5','margin:0 0 6px'),
  Q('.qp-fg','display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:5px'),
  Q('.qp-fi','display:flex;align-items:center;gap:6px;min-height:38px;padding:0 10px;border:1px solid var(--line);border-radius:9px;background:#0a1424;color:#fff;font:inherit;text-align:left'),
  Q('.qp-fi b','flex:1 1 auto;min-width:0;font:700 13px/1.15 var(--display,system-ui)'),
  Q('.qp-hg','display:flex;flex-direction:column;gap:8px'),
  Q('.qp-hc','display:flex;flex-direction:column;gap:6px'),
  Q('.qp-hc h4','margin:0 0 2px;font:800 15px var(--display,system-ui);color:#fff'),
  Q('.qp-hc details','margin:0!important'),
  Q('.qp-none','margin:0')
  ].join('\n')+'\n'+
  /* a narrow window (split screen): the band's numbers drop their words, water cards two across, lessons two across */
  'html body.phone-app #menuov #panel .qp-st small{display:none}html body.phone-app #menuov #panel .qp-head{flex-wrap:wrap}html body.phone-app #menuov #panel .qp-wg{grid-template-columns:repeat(2,minmax(0,1fr))}html body.phone-app #menuov #panel .qp-lg{grid-template-columns:repeat(2,minmax(0,1fr))}html body.phone-app #menuov #panel .qp-tools{flex-wrap:wrap}'+
  /* small phones (667 by 375 and the like): the three numbers lose their words, the icons say what they are */
  '@media (max-width:760px){html body.phone-land #menuov #panel .qp-st small{display:none}html body.phone-land #menuov #panel .qp-lg{grid-template-columns:repeat(2,minmax(0,1fr))}html body.phone-land #menuov #panel .qp-wg{grid-template-columns:repeat(3,minmax(0,1fr))}}'+
  '</style>'); }
/* line icons for the new pages' tabs at the top of the menu (the theme masks an icon per page; a page without one showed a square) */
{ const ico=d=>'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+d+'</svg>')+'")';
  const I8={ bait:'<path d="M12 3v9a4 4 0 1 1-8 0v-1"/><path d="M12 3h3"/><path d="M4 11l-2 2"/><path d="M15 14c2-1 4 0 5 2"/>', quests:'<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>', oddities:'<path d="M8 3h6v8l5 3.5V20H6.5L5 18v-4.5L8 11z"/><path d="M8 7h6M5.5 16h13"/>', prestige:'<circle cx="12" cy="13" r="6.5"/><path d="M9.2 10.6a3.4 3.4 0 0 1 3-1.8"/><path d="M12 3.5v2M6.2 5.6l1.3 1.5M17.8 5.6l-1.3 1.5"/>' };
  document.head.insertAdjacentHTML('beforeend','<style>'+Object.keys(I8).map(k=>`html body.phone-app #menuov .subbar .subp[data-sub="${k}"] .subi,html body.phone-land #menuov .subbar .subp[data-sub="${k}"] .subi{-webkit-mask:${ico(I8[k])} center/contain no-repeat;mask:${ico(I8[k])} center/contain no-repeat}`).join('\n')+'</style>'); }
/* SEARCH (director, 2026-11-18: "the search menu doesn't work properly and is at the top menu of all side panel full UIs. It only needs
   to be at the front of the upper panel"):
   - search lives on the fishing screen's top bar only; the menus' top row no longer repeats it
   - picking a page from the empty-search map now opens it (it only switched the page behind the scenes when no menu was open)
   - the map starts with the Top bar pages (Cooler, Aquarium, Bait, Fish Log, Tasks); results say "Top bar" / "Settings" instead
     of "Menu"; the same result never shows twice */
{ const TOP={cooler:1,aquarium:1,bait:1,journal:1,bounties:1};
  const where=t=>{ if(TOP[t]) return 'Top bar'; try{ const s=menuSecOf(t); if(s) return s.id==='more'?'Settings':s.name; }catch(e){ oops('mobile/quests08:menuSecOf',e); } return t==='settings'||t==='save'?'Settings':''; };
  const _sf=searchFind; searchFind=function(q){ const r=_sf.apply(this,arguments); if(!MOB()) return r; const seen=new Set(); return r.filter(e=>{ const k=e[0]+'|'+e[1]; if(seen.has(k)) return false; seen.add(k); return true; }); };
  const res=$('searchres'), ov=$('searchov');
  if(res&&ov){ new MutationObserver(()=>{ if(!MOB()) return;
      const map=res.querySelector('.sv-map'); if(map&&!map.querySelector('.sv8-top')) map.insertAdjacentHTML('afterbegin',`<div class="sv-sec sv8-top"><div class="sv-sec-h">Top bar</div>${Object.keys(TOP).map(t=>`<button type="button" class="sv-r sv-p" data-tab="${t}"><b>${esc((menuTabLabel(t)||[])[1]||t)}</b><span class="meta">${esc((typeof PAGE_DESC==='object'&&PAGE_DESC[t])||'')}</span></button>`).join('')}</div>`);
      res.querySelectorAll('.sv-r[data-i] .meta').forEach(m=>{ if(m.dataset.sv8) return; m.dataset.sv8='1'; const b=m.closest('.sv-r'), name=(b.querySelector('b')||{}).textContent||''; const e=SEARCH_IDX.find(x=>x[0]===name); if(e){ const w=where(e[1]); if(w) m.textContent=w; } });
    }).observe(res,{childList:true,subtree:true});
    ov.addEventListener('click',e=>{ if(!MOB()) return; const b=e.target.closest('.sv-p'); if(!b) return; e.stopImmediatePropagation(); e.stopPropagation(); ov.hidden=true; try{ if(MENU_OPEN){ setTab(b.dataset.tab); save(); } else openMenu(b.dataset.tab); }catch(er){ try{ openMenu(b.dataset.tab); }catch(e2){ oops('mobile/quests08:openMenu',e2); } } },true); }
  document.head.insertAdjacentHTML('beforeend','<style>html body.phone-land #menuov .mo-tb[title^="Search"],html body.phone-app #menuov .mo-tb[title^="Search"]{display:none!important}</style>'); }
/* the settings button is a gear again (director, 2026-11-18: "settings logo should go back to being a gear, it makes way more sense") */
{ const g='<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/>';
  const u='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+g+'</svg>')+'")';
  document.head.insertAdjacentHTML('beforeend',`<style>html body.phone-land .hud > .hudbtns > #settingsbtn::before,html body.phone-app .hud > .hudbtns > #settingsbtn::before,html body.phone-land #menuov .mo-tools .mo-tb:not([data-mo="search"])::before,html body.phone-app #menuov .mo-tools .mo-tb:not([data-mo="search"])::before{-webkit-mask:${u} center/contain no-repeat!important;mask:${u} center/contain no-repeat!important}</style>`); }
/* test builds: window.__searchQC() opens every search entry the way a tap does and checks it lands on its page (and section), then
   opens every page from the empty-search map. Part of every final QC (director, 2026-11-18). Returns {checked, bad[]}. */
if(/[?&]test\b/.test(location.search)) window.__searchQC=async()=>{ const w=ms=>new Promise(r=>setTimeout(r,ms)), bad=[]; let n=0; const ov=$('searchov'), q=$('searchq');
  const open=()=>{ try{ closeMenu(); }catch(e){ oops('mobile/quests08:closeMenu',e); } const b=$('searchbtn'); if(b) b.click(); };
  for(const e of SEARCH_IDX.slice()){ open(); await w(120); q.value=e[0].replace(/[^A-Za-z0-9 ]+/g,' ').replace(/ +/g,' ').trim(); /* typed like a player: words, no punctuation */ q.dispatchEvent(new Event('input',{bubbles:true})); await w(80);
    const btn=[...ov.querySelectorAll('.sv-r[data-i]')].find(x=>(x.querySelector('b')||{}).textContent===e[0]); if(!btn){ bad.push('not found: '+e[0]); continue; }
    if(/^(|Menu)$/.test(((btn.querySelector('.meta')||{}).textContent||'').trim())) bad.push('no location: '+e[0]);
    btn.click(); await w(260); n++; if(S.tab!==e[1]||!MENU_OPEN){ bad.push(e[0]+' -> '+S.tab+(MENU_OPEN?'':' (menu closed)')); continue; }
    if(typeof e[2]==='string'){ const s=$('panel').querySelector('.bwx-nav [aria-selected="true"]'), has=[...$('panel').querySelectorAll('.bwx-nav [data-sect]')].some(x=>x.dataset.sect.startsWith(e[2])); /* a section this save doesn't have (e.g. Find more when every pet is owned) is not a fault */ if(s&&has&&!s.textContent.trim().startsWith(e[2])&&!s.dataset.sect?.startsWith(e[2])) bad.push(e[0]+' section '+s.textContent.trim()); } }
  open(); await w(150); q.value=''; q.dispatchEvent(new Event('input',{bubbles:true})); await w(150); const tabs=[...ov.querySelectorAll('.sv-p')].map(b=>b.dataset.tab);
  for(const t of tabs){ open(); await w(120); q.value=''; q.dispatchEvent(new Event('input',{bubbles:true})); await w(100); const b=[...ov.querySelectorAll('.sv-p')].find(x=>x.dataset.tab===t); if(!b){ bad.push('map missing '+t); continue; } b.click(); await w(260); n++; if(S.tab!==t||!MENU_OPEN) bad.push('map '+t+' -> '+S.tab+(MENU_OPEN?'':' (menu closed)')); }
  try{ closeMenu(); }catch(e){ oops('mobile/quests08:closeMenu#2',e); } ov.hidden=true; return {checked:n, mapPages:tabs.length, bad}; };
/* search entries on phones: no keyboard shortcuts (touch screens); Save & codes lives in Save now */
try{ for(let i=SEARCH_IDX.length-1;i>=0;i--){ const e=SEARCH_IDX[i]; if(e[1]==='__keys'||e[0]==='Keyboard shortcuts'){ if(typeof MOB==='function') SEARCH_IDX.splice(i,1); continue; }
    if(e[1]==='settings'&&/Save & codes/.test(e[2]||'')) SEARCH_IDX[i]=['Save codes and gift codes','save','Save codes',e[3]+' gift']; } }catch(e){ oops('mobile/quests08:SEARCH_IDX.splice',e); }
/* section names that carry a count ("Find more · 30") still match a plain name from search, Quests or a link ("Find more"); search sets
   the section before it opens the page, so it opens right there */
{ const _sz=sectionize; sectionize=function(P,tab,groups,before){ try{ const s=SECT[tab]; if(s&&groups&&!groups.some(g=>g.name===s)){ const g=groups.find(g=>g.nodes&&g.nodes.length&&String(g.name).startsWith(s)); if(g) SECT[tab]=g.name; } }catch(e){ oops('mobile/quests08:groups.some',e); } return _sz.apply(this,arguments); };
  const _sg=searchGo; searchGo=function(e){ try{ if(MOB()&&e&&typeof e[2]==='string') SECT[e[1]]=e[2]; }catch(er){ oops('mobile/quests08:MOB',er); } return _sg.apply(this,arguments); }; }
