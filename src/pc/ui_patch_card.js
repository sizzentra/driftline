// PC: patch notes made for a big screen (director, 2026-11-17: hard to read). A wide card on a dimmed game. The notes are organized
// once for every device by patchHTML (d3_update.js: one card per topic, in order); PC only widens the cards and flows long lists
// into two columns (director, 2026-11-30).
document.head.insertAdjacentHTML('beforeend',`<style>
body.pch-on #evcard{background:rgba(4,9,18,.66)!important}
body.pch-on #evin:has(.pn-grid){width:min(1080px,calc(92*var(--uvw,1vw)))!important;max-width:none!important;max-height:calc(86*var(--uvh,1vh))!important;padding:22px 26px!important;text-align:left}
body.pch-on #evin:has(.pn-grid) > .rar,body.pch-on #evin:has(.pn-grid) > h3,body.pch-on #evin:has(.pn-grid) > p.sub{text-align:center}
body.pch-on #evin .pn-head{text-align:center;margin:6px 0 10px}
body.pch-on #evin .pn-head h3{font-size:24px;margin:2px 0 0}
body.pch-on #evin .pn-grid{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;align-items:start}
body.pch-on #evin .pn-sec ul{columns:2 340px;column-gap:32px} body.pch-on #evin .pn-sec li{break-inside:avoid}
body.pch-on #evin .pn-sec{background:#0e1a2c;border:1px solid #ffffff14;border-radius:14px;padding:12px 14px 10px}
body.pch-on #evin .pn-sec h4{margin:0 0 6px;font:800 12.5px var(--display,system-ui);letter-spacing:.07em;text-transform:uppercase;color:var(--gold,#ffd36a)}
body.pch-on #evin .pn-sec ul{margin:0;padding-left:18px;max-height:none!important;overflow:visible!important}
body.pch-on #evin .pn-sec li{font-size:14.5px;line-height:1.5;color:#dbe6f2;margin:0 0 6px}
body.pch-on #evin .pn-sec li:last-child{margin-bottom:0}
</style>`);
document.head.insertAdjacentHTML('beforeend',`<style>
/* PC: Next goal is as wide as its text needs (at most 460 px); cooler, aquarium and Fish Log sit together at the right */
html body.pch-on.dl-fish .hud > #goalchip{flex:0 1 auto!important;width:auto!important;max-width:460px!important;min-width:200px!important}
html body.pch-on.dl-fish .hud > .st-cool{margin-left:auto!important}
</style>`);
