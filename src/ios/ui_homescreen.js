// iPhone Home Screen app (director, 2026-11-17, screenshot): opened sideways, the whole game sat ~55 points too low, below an
// empty band. iOS can keep the safe-area numbers of the other orientation after launching or turning the phone, so the layout
// left room for a notch that isn't there (and, the other way round, upright could sit under the notch). Two fixes:
// 1. Sideways, an iPhone never needs room at the top (the status bar is hidden), so that layout no longer reads the top inset.
// 2. After a launch or a turn, iOS is made to read the safe areas again (the viewport setting is re-applied and styles refreshed).
document.head.insertAdjacentHTML('beforeend',`<style>
html body.phone-land.dl-fish{padding-top:6px!important}
html body.phone-land #menuov .mo-in{padding-top:5px!important}
html body.phone-land #menuov > #toast{top:auto!important;bottom:calc(10px + env(safe-area-inset-bottom))!important;height:auto!important} /* top:auto: with both top and bottom set, a one-line note ("Bought Crickets", "Claimed") stretched into a box over the whole menu; it now sits at the bottom like on Android (2026-11-18) */
html body.phone-land #menuov #panel .wd-prev{height:calc(100dvh - 150px)!important}
html body.phone-land .dlprev{top:4px!important}
</style>`);
{ const ios=/iP(hone|od|ad)/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
  if(ios){ const vp=document.querySelector('meta[name=viewport]'); let q=0;
    const refresh=()=>{ try{ if(vp){ const c=vp.getAttribute('content'); vp.setAttribute('content',c+' '); vp.setAttribute('content',c); }
        try{ if(window.scrollY||document.documentElement.scrollTop) window.scrollTo(0,0); }catch(e){ oops('ios/ui_homescreen:scrollTo',e); } /* qc 281: a page left scrolled after the switch sat lower than the screen */
        const r=document.documentElement; r.classList.add('sa-recalc'); void r.offsetHeight; r.classList.remove('sa-recalc'); try{ resize(); }catch(e){ oops('ios/ui_homescreen:resize',e); } }catch(e){ oops('ios/ui_homescreen:vp.getAttribute',e); } };
    const soon=()=>{ const a=document.activeElement; if(a&&(a.tagName==='INPUT'||a.tagName==='TEXTAREA')) return; /* the keyboard resizes the view too: never re-measure while typing */ clearTimeout(q); [80,400,1000].forEach(ms=>setTimeout(refresh,ms)); };
    addEventListener('orientationchange',soon); addEventListener('resize',soon); addEventListener('pageshow',soon); if(window.visualViewport) visualViewport.addEventListener('resize',soon); document.addEventListener('fullscreenchange',soon); document.addEventListener('webkitfullscreenchange',soon); /* qc 281: the switch to full screen is measured again too */ document.addEventListener('visibilitychange',()=>{ if(!document.hidden) soon(); });
    soon(); }
  document.head.insertAdjacentHTML('beforeend','<style>html.sa-recalc body{padding-bottom:calc(env(safe-area-inset-bottom) + 0.01px)}</style>'); }
