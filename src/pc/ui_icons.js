// =====================================================================
// PC page tabs show the same line icons as phones (director, 2026-11-29: "some icons dont match on all platforms": PC had emoji, a
// museum for Trophy Room and a boot for Oddities). The pictures are cw_icons.js's; the emoji stays in the page as text, hidden, so a
// page without a line icon still shows its emoji.
// =====================================================================
document.head.insertAdjacentHTML('beforeend','<style>'+Object.keys(LINE_ICONS).map(k=>`body.pch-on #menuov .subbar .subp[data-sub="${k}"] .subi{font-size:0;width:16px;height:16px;flex:0 0 16px;display:inline-block;background:currentColor;-webkit-mask:${lineIcon(k)} center/contain no-repeat;mask:${lineIcon(k)} center/contain no-repeat}`).join('\n')+'</style>');
/* the header's search button, on the water and in the menus, was an emoji: the same line picture as the phones' (settings keeps its gear, as on phones) */
document.head.insertAdjacentHTML('beforeend','<style>'+['search'].map(k=>`body.pch-on #pchead .pch-tb[data-pch="${k}"],body.pch-on #menuov .mo-tb[data-mo="${k}"]{font-size:0!important}body.pch-on #pchead .pch-tb[data-pch="${k}"]::before,body.pch-on #menuov .mo-tb[data-mo="${k}"]::before{content:"";width:18px;height:18px;display:inline-block;background:currentColor;-webkit-mask:${lineIcon(k)} center/contain no-repeat;mask:${lineIcon(k)} center/contain no-repeat}`).join('\n')+'</style>');
