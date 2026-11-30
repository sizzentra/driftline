// Feats on phones: the looks of the shared Feats layout (cw_feats_view.js), the same page as PC (director, 2026-11-30: "Mobile still has
// the old load out for feats, any chance we can update it to match the pc version? And can make it work for mobile?").
// Held sideways: the groups in a column on the left that scrolls when they do not fit, the chosen group's feats two across.
// A narrow window (split screen): the groups become one row of chips above one column of feats.
document.head.insertAdjacentHTML('beforeend',`<style>
html body.phone-land #menuov #panel .ft-rd,html body.phone-app #menuov #panel .ft-rd{display:grid;grid-template-columns:208px minmax(0,1fr);gap:10px;align-items:start}
html body.phone-land #menuov #panel .ft-rail,html body.phone-app #menuov #panel .ft-rail{display:flex;flex-direction:column;gap:2px;padding:8px;border-radius:14px;background:#0c1626;border:1px solid #ffffff12;position:sticky;top:0;overflow-y:auto;overscroll-behavior:contain;-webkit-overflow-scrolling:touch}
html body.phone-land #menuov #panel .ft-total,html body.phone-app #menuov #panel .ft-total{display:grid;grid-template-columns:auto 1fr;align-items:baseline;gap:2px 6px;padding:2px 6px 7px;margin-bottom:3px;border-bottom:1px solid #ffffff14;color:#9fb2c8;font-size:11px}
html body.phone-land #menuov #panel .ft-total b,html body.phone-app #menuov #panel .ft-total b{font:800 16px var(--display,system-ui);color:#fff}
html body.phone-land #menuov #panel .ft-total .ft-bar,html body.phone-app #menuov #panel .ft-total .ft-bar{grid-column:1 / -1}
html body.phone-land #menuov #panel .ft-cat,html body.phone-app #menuov #panel .ft-cat{position:relative;flex:none;display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:6px;min-height:36px;padding:6px 9px 8px;border-radius:10px;border:1px solid transparent;background:none;color:#dbe7f3;font:800 12px var(--display,system-ui);text-align:left}
html body.phone-land #menuov #panel .ft-cat > span:first-child,html body.phone-app #menuov #panel .ft-cat > span:first-child{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
html body.phone-land #menuov #panel .ft-cat[aria-pressed="true"],html body.phone-app #menuov #panel .ft-cat[aria-pressed="true"]{background:#1d3150;border-color:#7fb8ff55;color:#fff;box-shadow:inset 3px 0 0 #7fb8ff}
html body.phone-land #menuov #panel .ft-cat small,html body.phone-app #menuov #panel .ft-cat small{display:none}
html body.phone-land #menuov #panel .ft-cat .ft-bar,html body.phone-app #menuov #panel .ft-cat .ft-bar{position:absolute;left:9px;right:9px;bottom:3px;height:3px}
html body.phone-land #menuov #panel .ft-cat.got .ft-n,html body.phone-app #menuov #panel .ft-cat.got .ft-n{color:#7fe3c4}
html body.phone-land #menuov #panel .ft-n,html body.phone-app #menuov #panel .ft-n{font:700 11px var(--display,system-ui);color:#9fb2c8}
html body.phone-land #menuov #panel .ft-bar,html body.phone-app #menuov #panel .ft-bar{display:block;height:4px;border-radius:4px;background:#ffffff14;overflow:hidden}
html body.phone-land #menuov #panel .ft-bar b,html body.phone-app #menuov #panel .ft-bar b{display:block;height:100%;border-radius:4px;background:linear-gradient(90deg,#7fe3c4,#ffd36a)}
html body.phone-land #menuov #panel .ft-main h3,html body.phone-app #menuov #panel .ft-main h3{margin:0 2px 6px;font:800 17px var(--display,system-ui);color:#fff;display:flex;align-items:baseline;gap:8px}
html body.phone-land #menuov #panel .ft-main h3 .ft-n,html body.phone-app #menuov #panel .ft-main h3 .ft-n{font-size:12px}
html body.phone-land #menuov #panel .ft-goal,html body.phone-app #menuov #panel .ft-goal{margin:0 0 8px;padding:6px 10px;border-radius:10px;background:#ffd36a14;border:1px solid #ffd36a44;color:#ffe9b0;font:700 12px var(--display,system-ui)}
html body.phone-land #menuov #panel .ft-goal b,html body.phone-app #menuov #panel .ft-goal b{color:#ffd36a}
html body.phone-land #menuov #panel .ft-goal.got,html body.phone-app #menuov #panel .ft-goal.got{background:#7fe3c414;border-color:#7fe3c455;color:#bff3e2}
html body.phone-land #menuov #panel .ft-goal.got b,html body.phone-app #menuov #panel .ft-goal.got b{color:#7fe3c4}
html body.phone-land #menuov #panel.pg08[data-pg-tab="feats"] .ft-main > .grid,html body.phone-app #menuov #panel.pg08[data-pg-tab="feats"] .ft-main > .grid{display:grid!important;grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:8px!important}
@media (max-width:780px){ /* small phones held sideways (667 by 375): a narrower group column, one card a row */
html body.phone-land #menuov #panel .ft-rd{grid-template-columns:168px minmax(0,1fr);gap:8px}
html body.phone-land #menuov #panel .ft-cat{font-size:11.5px;padding:5px 7px 7px;gap:4px}
html body.phone-land #menuov #panel .ft-cat > span:first-child{white-space:normal;line-height:1.15}
html body.phone-land #menuov #panel.pg08[data-pg-tab="feats"] .ft-main > .grid{grid-template-columns:minmax(0,1fr)!important}
}
@media (max-width:560px){
html body.phone-app #menuov #panel .ft-rd{grid-template-columns:minmax(0,1fr)}
html body.phone-app #menuov #panel .ft-rail{flex-direction:row;height:auto!important;overflow-x:auto;overflow-y:hidden;position:static;padding:6px}
html body.phone-app #menuov #panel .ft-total{display:none}
html body.phone-app #menuov #panel .ft-cat{min-width:max-content}
html body.phone-app #menuov #panel.pg08[data-pg-tab="feats"] .ft-main > .grid{grid-template-columns:minmax(0,1fr)!important}
}
</style>`);
