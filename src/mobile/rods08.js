// =====================================================================
// The Rods page on phones (director, 2026-11-28: "yes build it", after the mockup docs/reference/ui_layouts/rods_phone_mockup.png):
// how the shared layout (cw_rods_view.js) looks sideways on a phone and in a narrow window. Scales at the end of the row of Upgrades
// pages; the rod in use with its slots beside the presets; every attachment four across (three on a small phone, two in a narrow
// window); Change rod a layer over the page with rods four across. Android + iPhone + tablets.
// =====================================================================
{ const Q=(sel,css)=>sel.split(',').map(s=>'html body.phone-land #menuov '+s.trim()+',html body.phone-app #menuov '+s.trim()).join(',')+'{'+css+'}';
  document.head.insertAdjacentHTML('beforeend','<style>'+[
  Q('#panel[data-pg-tab="rods"]','position:relative'),
  Q('.subbar .rd-scales','display:inline-flex;align-items:center;gap:6px;align-self:center;padding:3px 10px;border:1px solid #ffd36a88;border-radius:999px;background:#0e1a2c;color:#ffd36a;font:700 11px var(--display,system-ui);white-space:nowrap'),
  Q('.subbar .rd-scales svg','width:14px;height:14px'),
  Q('.subbar .rd-scales span','color:#cfd9e4'),
  Q('.subbar .rd-scales b','font:800 14px var(--display,system-ui);color:#fff'),
  Q('#panel .rd-top','display:grid;grid-template-columns:minmax(0,1.5fr) minmax(0,1fr);gap:6px;align-items:start;margin:0 0 8px'),
  Q('#panel .rd-top > .rodnow','margin:0!important;padding:8px 10px!important;border-radius:12px'),
  Q('#panel .rodnow h4','font-size:15px'),
  Q('#panel .rodnow .meta','font-size:12px'),
  Q('#panel .rodnow > .row.spread > :last-child','display:flex;flex-direction:column;align-items:flex-end;gap:4px'),
  Q('#panel .rd-change','display:inline-flex;align-items:center;gap:6px;min-height:32px!important;padding:0 10px!important;font-size:12px!important'),
  Q('#panel .rd-change svg','width:14px;height:14px'),
  Q('#panel .rd-ah','display:flex;align-items:center;justify-content:space-between;gap:8px;margin:6px 0 0;padding-top:6px;border-top:1px solid var(--line)'),
  Q('#panel .rd-ah h5','margin:0'),
  Q('#panel .rd-slots .slotrow','display:grid!important;grid-template-columns:48px minmax(0,1fr);align-items:center;gap:8px;margin:4px 0!important'),
  Q('#panel .rd-slots .slotrow > b','font:800 10px var(--display,system-ui);letter-spacing:.05em;text-transform:uppercase;color:#8fa6bf'),
  Q('#panel .rd-sel','width:100%;height:32px;padding:0 8px;border-radius:8px;border:1px solid #7fe3c466;background:#0a1424;color:#e6f2ff;font:700 12px var(--display,system-ui)'),
  Q('#panel .rd-top > .rp-box','margin:0;padding:8px 10px;border:1px solid var(--line);border-radius:12px;background:#0e1a2c'),
  Q('#panel .rd-top .rp-head span,#panel .rd-top .rp8-why','display:none'),
  Q('#panel .rd-top .rp8 .rp-lv','white-space:normal!important;overflow:visible!important;text-overflow:clip!important'),
  Q('#panel .rd-top .rp-list','display:flex;flex-direction:column;gap:5px'),
  Q('#panel .rd-top .rp-card','margin:0;padding:6px 8px;gap:3px'),
  Q('#panel .rd-top .rp-card.empty','flex-direction:row;flex-wrap:wrap;align-items:center;gap:4px 8px;text-align:left'),
  Q('#panel .rd-top .rp-card.empty .btn','margin-left:auto'),
  Q('#panel .rd-sh','display:flex;align-items:center;gap:8px;margin:2px 0 6px'),
  Q('#panel .rd-sh h3','margin:0 auto 0 0;font:800 15px var(--display,system-ui);color:#fff'),
  Q('#panel .rd-sh h3 span','margin-left:6px;font:700 11px var(--display,system-ui);color:#cfd9e4'),
  Q('#panel .rd-f','display:flex;gap:4px'),
  Q('#panel .rd-ag','display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:5px!important'),
  Q('#panel .rd-ag > .tile,#panel .rd-rg > .tile','margin:0!important;padding:6px 8px!important;display:flex;flex-direction:column;gap:2px'),
  Q('#panel .rd-ag > .tile[hidden],#panel .rd-rg > .tile[hidden]','display:none'),
  Q('#panel .rd-ag > .tile h4,#panel .rd-rg > .tile h4','font-size:13px;margin:0'),
  Q('#panel .rd-ag > .tile > .btn,#panel .rd-ag > .tile > .badge','margin-top:auto;align-self:stretch;text-align:center;justify-content:center'),
  Q('#panel .rd-layer','position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;gap:6px;padding:8px 10px;border:1px solid #7fe3c455;border-radius:14px;background:#081120f7;overflow:auto'),
  Q('#panel .rd-layer[hidden]','display:none'),
  Q('#panel .rd-lh','display:flex;align-items:center;gap:8px'),
  Q('#panel .rd-li','color:#7fe3c4;display:grid'),
  Q('#panel .rd-lh > div','flex:1 1 auto;min-width:0'),
  Q('#panel .rd-lh h3','margin:0;font:800 17px var(--display,system-ui);color:#fff'),
  Q('#panel .rd-lh p','display:none'),
  Q('#panel .rd-x','width:34px;height:34px;border-radius:10px;border:1px solid var(--line);background:#0e1a2c;color:#fff;font:700 20px/1 system-ui'),
  Q('#panel .rd-lbar','display:flex;align-items:center;gap:6px'),
  Q('#panel .rd-cur','display:none'),
  Q('#panel .rd-q','flex:1 1 auto;min-width:0;min-height:34px;margin:0;padding:0 12px;border-radius:999px;border:1px solid var(--line);background:#0a1424;color:#fff;font-size:14px'),
  Q('#panel .rd-rg','display:grid!important;grid-template-columns:repeat(4,minmax(0,1fr))!important;gap:5px!important'),
  Q('#panel .rd-rg > .tile.done','border-color:#ffd36a!important'),
  Q('#panel .rd-rg > .tile > .btn,#panel .rd-rg > .tile > span.meta:last-child','margin-top:auto')
  ].join('\n')+'\n'+
  /* small phones (667 by 375 and the like): three across; a narrow window: one column on top, two across */
  '@media (max-width:760px){html body.phone-land #menuov #panel .rd-top{grid-template-columns:minmax(0,1fr)}html body.phone-land #menuov #panel .rd-ag,html body.phone-land #menuov #panel .rd-rg{grid-template-columns:repeat(3,minmax(0,1fr))!important}html body.phone-land #menuov .subbar .rd-scales span{display:none}}'+
  'html body.phone-app #menuov #panel .rd-top{grid-template-columns:minmax(0,1fr)}html body.phone-app #menuov #panel .rd-ag,html body.phone-app #menuov #panel .rd-rg{grid-template-columns:repeat(2,minmax(0,1fr))!important}html body.phone-app #menuov .subbar .rd-scales span{display:none}'+
  '</style>'); }
