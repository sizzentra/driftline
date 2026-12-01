// =====================================================================
// PC: the water's height (moved out of the shared bj_polish036.js, code tidy 2026-12-01; platform rule 5). One value step on
// stageHOverride (c_logic.js), placed by the //@layer line where the three old PC rules stood, so the shared rules after it still
// run on top. Phones never had these classes, so they are unchanged.
// =====================================================================
/* PC's water height, one step (Codex, 2026-12-01: the three rules each read the top bar's position): the side panel collapsed first, then the wide
   layout (both under the top bar), then the narrow PC window, which only fills in when nothing earlier gave a height */
stepOn('stageH',(v,W)=>{ const b=document.body.classList, side=b.contains('pc-app')&&b.contains('side-off'), wide=b.contains('pc-wide');
  if(side||wide){ const hud=document.querySelector('.hud'), top=hud?hud.getBoundingClientRect().bottom:60; return Math.max(300,Math.min(Math.round(W*(side?.62:1.15)),Math.round((innerHeight-top-22)/UIZ))); }
  if(v||!b.contains('pc-app')) return v; return Math.max(260,Math.min(Math.round(W*.5),Math.round(innerHeight/UIZ*.38))); });
