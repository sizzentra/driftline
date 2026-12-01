// =====================================================================
// Test notes (shared helper). Each platform's own notes file (src/pc, src/android, src/ios) calls addTestNotes(...) with
// its text. In a preview build the notes go on top of the patch notes list and open once per device and notes text; the
// live game ignores them. They carry no version number (the director picks it at release).
// =====================================================================
function addTestNotes(n){ try{ if(!window.DL_PREVIEW||!n||!Array.isArray(n.items)||!n.items.length) return; PATCHES.unshift(n);
    const txt=n.name+'|'+n.items.join('|'); let hsh=0; for(let i=0;i<txt.length;i++) hsh=(hsh*31+txt.charCodeAt(i))|0; /* any change to the text opens the card again (2026-11-18: lines added to an existing item never re-opened it) */
    const id='dl-test-notes:'+(window.DL_BUILD||'')+':'+hsh; let seen=''; try{ seen=localStorage.getItem('dl-test-notes')||''; }catch(e){ oops('bt_testnotes:localStorage.getItem',e); }
    if(seen===id) return; let tries=0;
    const go=()=>{ if(NOTES_SHOWN.has(n)){ try{ localStorage.setItem('dl-test-notes',id); }catch(e){ oops('bt_testnotes:seen',e); } return; } /* already shown in What’s new (qc 280) */
      if(G.st!=='idle'||(typeof MENU_OPEN!=='undefined'&&MENU_OPEN)){ tries++; setTimeout(go,tries<20?1500:4000); return; } /* waits until you are free, however long (it gave up after 30 s, so a player who started fishing at once never saw the card; director, 2026-11-30) */
      try{ localStorage.setItem('dl-test-notes',id); }catch(e){ oops('bt_testnotes:localStorage.setItem',e); } try{ showPatchNotes(n); }catch(e){ oops('bt_testnotes:showPatchNotes',e); } };
    setTimeout(go,3500); }catch(e){ oops('bt_testnotes:Array.isArray',e); } }
