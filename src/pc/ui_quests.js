// =====================================================================
// The Quests page on PC: how the shared layout (cw_quests_view.js, the director's sketches of 2026-11-28) looks on a big screen.
// Sizes in docs/PLATFORM_DESIGN.md, "The Quests page".
// =====================================================================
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
/* Goals: the goal, the live event, what waits and the voyage sit in one row above the journey, which takes the whole width. As a side column
   they ran off the bottom of the screen while the journey left empty room beside them (director, 2026-11-28: "not everything fits on the
   screen, and goals has alot of empty space near it"); the tab's own name and line are left to the tab button */
body.pch-on #menuov #panel .q8-sec.qp-sec[data-q8sec="Goals"]{grid-template-columns:minmax(0,1fr)}
body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side{position:static;display:flex;flex-direction:row;flex-wrap:wrap;align-items:stretch;gap:12px}
body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side > .qp-big,body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side > h3,body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side > p{display:none}
body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side > .q8-goal{flex:1 1 300px;min-width:0;display:grid!important;grid-template-columns:minmax(0,1fr) auto;column-gap:14px;align-items:center;align-content:center}
body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side > .q8-goal > *{grid-column:1}
body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side > .q8-goal > .btn{grid-column:2;grid-row:1 / span 4;margin:0}
body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side > .q8-row{flex:1 1 260px;min-width:0;flex-direction:column;align-items:flex-start;justify-content:center}
body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side > .qp-wait{flex:2 1 460px;min-width:0;display:flex;flex-direction:column;gap:6px;padding:10px 12px;border:1px solid var(--line);border-radius:12px;background:#0e1a2c}
body.pch-on #menuov #panel .qp-wait h5{margin:0!important}
body.pch-on #menuov #panel .qp-wait .q8-list{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px}
body.pch-on #menuov #panel .qp-wait .q8-row{flex-direction:row!important;flex-wrap:nowrap!important;align-items:center;justify-content:space-between;gap:10px;padding:6px 10px!important;margin:0!important}
body.pch-on #menuov #panel .qp-wait .q8-row b{min-width:0;font-size:14px}
body.pch-on #menuov #panel .qp-sec[data-q8sec="Goals"] > .qp-side > .qp-sail{flex:1 1 220px;min-width:0;display:flex;align-items:center}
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
body.pch-on #menuov #panel .qp-place h5{margin:0 0 8px;font-size:16px;color:#fff}
body.pch-on #menuov #panel .qp-place{padding:10px 14px}
body.pch-on #menuov #panel .qp-fg{display:grid;grid-template-columns:repeat(var(--c,4),minmax(0,1fr));gap:8px}
body.pch-on #menuov #panel .qp-fi{display:flex;align-items:center;gap:8px;min-height:40px;padding:0 12px;border:1px solid var(--line);border-radius:10px;background:#0a1424;color:#fff;font:inherit;text-align:left;cursor:pointer}
body.pch-on #menuov #panel .qp-fi:hover{border-color:#7fe3c4}
body.pch-on #menuov #panel .qp-fi b{flex:1 1 auto;min-width:0;font:700 15px/1.2 var(--display,system-ui)}
body.pch-on #menuov #panel .qp-sec .q8-find{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-auto-flow:row dense;gap:10px}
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
body.pch-on #menuov #panel .qp-th{flex-basis:84px}
body.pch-on #menuov #panel .qp-w{min-height:70px;gap:8px}
body.pch-on #menuov #panel .qp-wn b{font-size:14px}
body.pch-on #menuov #panel .qp-wn small{font-size:11px}
body.pch-on #menuov #panel .qp-wg{gap:8px}
body.pch-on #menuov #panel .qp-jour .qp-ch{margin-bottom:8px}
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
