// =====================================================================
// The Rods page on PC: how the shared layout (cw_rods_view.js, the director's sketches of 2026-11-28) looks on a big screen.
// Sizes in docs/PLATFORM_DESIGN.md, "The Rods page".
// =====================================================================
document.head.insertAdjacentHTML('beforeend',`<style>
body.pch-on #menuov #panel[data-pg-tab="rods"]{position:relative}
body.pch-on #menuov #panel .rd-slots .slotrow{display:grid!important;grid-template-columns:64px minmax(0,1fr);align-items:center;gap:10px;margin:4px 0!important;padding:0!important;border:0!important;min-height:0!important;background:none!important}
body.pch-on #menuov #panel .rd-slots .slotrow > b{font:800 12px var(--display,system-ui);letter-spacing:.06em;text-transform:uppercase;color:#8fa6bf}
body.pch-on #menuov #panel .rd-sel{width:100%;height:34px;padding:0 10px;border-radius:10px;border:1px solid #7fe3c466;background:#0a1424;color:#e6f2ff;font:700 13px var(--display,system-ui);cursor:pointer}
body.pch-on #menuov #panel .rd-sel:hover{border-color:#7fe3c4}
body.pch-on #menuov #panel .rd-scales{display:inline-flex;align-items:center;gap:6px;margin-right:auto;padding:4px 12px;border:1px solid #b48cff66;border-radius:999px;background:#0e1a2c;font:700 12px var(--display,system-ui);color:#cfd9e4} /* director, 2026-11-29: Scales in the rod card */
body.pch-on #menuov #panel .rd-scales svg{width:15px;height:15px;color:#c9a8ff}
body.pch-on #menuov #panel .rd-scales b{font:800 15px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .rd-top{display:grid;grid-template-columns:minmax(0,1.7fr) minmax(320px,1fr);gap:16px;align-items:stretch;margin:0 0 16px}
body.pch-on #menuov #panel .rd-top > .rodnow{margin:0!important;padding:12px 16px!important;border-radius:16px}
body.pch-on #menuov #panel .rodnow h4{font-size:22px}
body.pch-on #menuov #panel .rodnow .rar{font-size:12px}
body.pch-on #menuov #panel .rodnow > .row.spread > :last-child{display:flex;flex-direction:row;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:8px} /* director, 2026-11-29: the whole page fits one 1920 by 1080 screen: level, Max level and Change rod sit in one row */
body.pch-on #menuov #panel .rd-change{display:inline-flex;align-items:center;gap:8px;min-height:40px!important}
body.pch-on #menuov #panel .rd-ah{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0 2px;padding-top:8px;border-top:1px solid var(--line)}
body.pch-on #menuov #panel .rd-ah h5{margin:0}
body.pch-on #menuov #panel .rd-top > .rp-box{margin:0}
body.pch-on #menuov #panel .rd-top .rp-list{display:flex;flex-direction:column;gap:8px}
body.pch-on #menuov #panel .rd-top .rp-card{margin:0;padding:10px 14px}
body.pch-on #menuov #panel .rd-top .rp-card.empty{display:flex;flex-direction:row;flex-wrap:wrap;align-items:center;gap:6px 12px;text-align:left}
body.pch-on #menuov #panel .rd-top .rp-card.empty .btn{margin-left:auto}
body.pch-on #menuov #panel .rd-top > .rp-box{display:flex;flex-direction:column;gap:8px;padding:12px 16px;border:1px solid var(--line);border-radius:16px;background:linear-gradient(180deg,#14223a,#0f1a2c)} /* director, 2026-11-29: the presets in a card like the rod's, the same height ("make it look a little neater") */
body.pch-on #menuov #panel .rd-top .rp-head{flex-direction:row;align-items:center;gap:8px}
body.pch-on #menuov #panel .rd-top .rp-head b{display:flex;align-items:center;gap:8px;font:800 12px var(--display,system-ui);letter-spacing:.08em;text-transform:uppercase;color:#8fa6bf}
body.pch-on #menuov #panel .rd-top .rp-head b::before{content:"";width:6px;height:6px;border-radius:50%;background:var(--gold,#ffd36a);box-shadow:0 0 8px #ffd36aaa}
body.pch-on #menuov #panel .rd-top .rp-head span{display:none}
body.pch-on #menuov #panel .rd-top .rp-list{flex:1 1 auto;justify-content:space-between}
body.pch-on #menuov #panel .rd-top .rp-card{padding:8px 12px;border-radius:12px}
body.pch-on #menuov #panel .rd-top .rp-card.on{padding:10px 12px}
body.pch-on #menuov #panel .rd-sh{display:flex;align-items:center;gap:16px;margin:4px 0 10px}
body.pch-on #menuov #panel .rd-sh h3{margin:0 auto 0 0;font:800 20px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .rd-sh h3 span{margin-left:10px;font:700 14px var(--display,system-ui);color:#cfd9e4}
body.pch-on #menuov #panel .rd-f{display:flex;gap:6px}
body.pch-on #menuov #panel .rd-ag{display:grid!important;grid-template-columns:repeat(5,minmax(0,1fr))!important;gap:8px!important}
body.pch-on #menuov #panel .rd-ag > .tile{margin:0!important;padding:8px 12px!important;display:flex;flex-direction:column;gap:3px}
body.pch-on #menuov #panel .rd-ag > .tile[hidden],body.pch-on #menuov #panel .rd-rg > .tile[hidden]{display:none}
body.pch-on #menuov #panel .rd-ag > .tile[data-own="0"]{opacity:.82}
body.pch-on #menuov #panel .rd-ag > .tile h4{font-size:16px;margin:0}
body.pch-on #menuov #panel .rd-ag > .tile .val{font-weight:800}
body.pch-on #menuov #panel .rd-ag > .tile > .btn,body.pch-on #menuov #panel .rd-ag > .tile > .badge{margin-top:auto;align-self:stretch;text-align:center;justify-content:center}
body.pch-on #menuov #panel .rd-layer{position:absolute;inset:0;z-index:20;display:flex;flex-direction:column;gap:12px;padding:18px 22px;border:1px solid #7fe3c455;border-radius:18px;background:#081120f7;box-shadow:0 20px 60px #000a;overflow:auto}
body.pch-on #menuov #panel .rd-layer[hidden]{display:none}
body.pch-on #menuov #panel .rd-lh{display:flex;align-items:center;gap:14px}
body.pch-on #menuov #panel .rd-li{color:#7fe3c4;display:grid}
body.pch-on #menuov #panel .rd-li svg{width:28px;height:28px}
body.pch-on #menuov #panel .rd-lh > div{flex:1 1 auto}
body.pch-on #menuov #panel .rd-lh h3{margin:0;font:800 26px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .rd-lh p{margin:2px 0 0;font-size:14px;color:#cfd9e4}
body.pch-on #menuov #panel .rd-x{width:42px;height:42px;border-radius:12px;border:1px solid var(--line);background:#0e1a2c;color:#fff;font:700 24px/1 system-ui;cursor:pointer}
body.pch-on #menuov #panel .rd-x:focus-visible,body.pch-on #menuov #panel .rd-change:focus-visible{outline:3px solid #7fe3c4;outline-offset:2px}
body.pch-on #menuov #panel .rd-lbar{display:flex;align-items:center;gap:14px}
body.pch-on #menuov #panel .rd-cur{flex:0 1 460px;min-width:0;display:flex;flex-direction:column;gap:2px;padding:10px 14px;border:1px solid #7fe3c4;border-radius:14px;background:#0e1a2c}
body.pch-on #menuov #panel .rd-k{font:800 12px var(--display,system-ui);letter-spacing:.06em;text-transform:uppercase;color:#7fe3c4}
body.pch-on #menuov #panel .rd-cur b{font:800 18px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .rd-cur b i{font-style:normal;color:#ffd36a;margin-left:6px}
body.pch-on #menuov #panel .rd-cur small{font-size:13px;color:#cfd9e4;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.pch-on #menuov #panel .rd-q{flex:1 1 320px;max-width:440px;min-height:40px;margin:0 0 0 auto;padding:0 14px;border-radius:999px;border:1px solid var(--line);background:#0a1424;color:#fff;font-size:15px}
body.pch-on #menuov #panel .rd-rg{display:grid!important;grid-template-columns:repeat(6,minmax(0,1fr))!important;gap:10px!important}
body.pch-on #menuov #panel .rd-rg > .tile{margin:0!important;padding:10px 12px!important;display:flex;flex-direction:column;gap:4px}
body.pch-on #menuov #panel .rd-rg > .tile h4{font-size:16px;margin:0}
body.pch-on #menuov #panel .rd-rg > .tile.done{border-color:#ffd36a!important}
body.pch-on #menuov #panel .rd-rg > .tile > .btn,body.pch-on #menuov #panel .rd-rg > .tile > span.meta:last-child{margin-top:auto}
@media (max-width:1500px){
body.pch-on #menuov #panel .rd-top{grid-template-columns:minmax(0,1.4fr) minmax(280px,1fr)}
body.pch-on #menuov #panel .rd-ag{grid-template-columns:repeat(4,minmax(0,1fr))!important}
body.pch-on #menuov #panel .rd-rg{grid-template-columns:repeat(4,minmax(0,1fr))!important}
}
@media (max-width:1100px){
body.pch-on #menuov #panel .rd-top{grid-template-columns:minmax(0,1fr)}
body.pch-on #menuov #panel .rd-ag,body.pch-on #menuov #panel .rd-rg{grid-template-columns:repeat(3,minmax(0,1fr))!important}
body.pch-on #menuov #panel .rd-lbar{flex-wrap:wrap}
}
</style>`);
