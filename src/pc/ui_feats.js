// Feats on PC: the looks of the shared Feats layout (cw_feats_view.js): the group column on the left reaches the bottom of the screen,
// the chosen group's feats three across (director, 2026-11-29 and 30).
document.head.insertAdjacentHTML('beforeend',`<style>
body.pch-on #menuov #panel .ft-rd{display:grid;grid-template-columns:270px minmax(0,1fr);gap:20px;align-items:start}
body.pch-on #menuov #panel .ft-rail{display:flex;flex-direction:column;gap:1px;padding:10px 12px;border-radius:16px;background:#0c1626;border:1px solid #ffffff12;position:sticky;top:0;overflow-y:auto}
body.pch-on #menuov #panel .ft-total{display:grid;gap:4px;padding:2px 8px 8px;margin-bottom:4px;border-bottom:1px solid #ffffff14;color:#9fb2c8;font-size:13px}
body.pch-on #menuov #panel .ft-total b{font:800 20px var(--display,system-ui);color:#fff}
body.pch-on #menuov #panel .ft-cat{display:grid;grid-template-columns:minmax(0,1fr) auto;row-gap:3px;align-items:center;text-align:left;padding:6px 12px;border-radius:11px;border:1px solid transparent;background:none;color:#dbe7f3;font:800 14px var(--display,system-ui);cursor:pointer}
body.pch-on #menuov #panel .ft-cat:hover{background:#ffffff0b}
body.pch-on #menuov #panel .ft-cat[aria-pressed="true"]{background:#1d3150;border-color:#7fb8ff55;color:#fff;box-shadow:inset 3px 0 0 #7fb8ff}
body.pch-on #menuov #panel .ft-cat small{grid-column:1 / -1}
body.pch-on #menuov #panel .ft-cat{position:relative;padding-bottom:9px}
body.pch-on #menuov #panel .ft-cat .ft-bar{position:absolute;left:12px;right:12px;bottom:3px;height:3px}
body.pch-on #menuov #panel .ft-cat small{font:700 11px var(--display,system-ui);color:#8fa6bf;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
body.pch-on #menuov #panel .ft-cat.got small{color:#7fe3c4}
body.pch-on #menuov #panel .ft-n{font:700 12.5px var(--display,system-ui);color:#9fb2c8}
body.pch-on #menuov #panel .ft-bar{display:block;height:5px;border-radius:5px;background:#ffffff14;overflow:hidden}
body.pch-on #menuov #panel .ft-bar b{display:block;height:100%;border-radius:5px;background:linear-gradient(90deg,#7fe3c4,#ffd36a)}
body.pch-on #menuov #panel .ft-main h3{margin:2px 2px 10px;font:800 22px var(--display,system-ui);color:#fff;display:flex;align-items:baseline;gap:12px}
body.pch-on #menuov #panel .ft-goal{margin:0 0 12px;padding:10px 14px;border-radius:12px;background:#ffd36a14;border:1px solid #ffd36a44;color:#ffe9b0;font:700 13px var(--display,system-ui)}
body.pch-on #menuov #panel .ft-goal b{color:#ffd36a}
body.pch-on #menuov #panel .ft-goal.got{background:#7fe3c414;border-color:#7fe3c455;color:#bff3e2}
body.pch-on #menuov #panel .ft-goal.got b{color:#7fe3c4}
body.pch-on #menuov #panel .ft-main > .grid{display:grid!important;grid-template-columns:repeat(3,minmax(0,1fr))!important;gap:14px!important}
body.pch-on #menuov #panel .ft-main > .grid > .tile{padding:16px 18px} body.pch-on #menuov #panel .ft-main > .grid > .tile h4{font-size:20px} body.pch-on #menuov #panel .ft-main > .grid > .tile .meta{font-size:15px} body.pch-on #menuov #panel .ft-main > .grid > .tile .val{font-size:16px!important} body.pch-on #menuov #panel .ft-main > .grid > .tile .prog{margin:10px 0} /* bigger cards, three across at every PC size (director, 2026-11-30) */
body.pch-on #menuov #panel .ft-cat{flex:1 1 auto} /* the groups share the column's height */
</style>`);
