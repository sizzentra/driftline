// =====================================================================
// One set of line icons for every platform (director, 2026-11-29: "some icons dont match on all platforms": PC showed emoji on its page
// tabs, a museum for Trophy Room and a boot for Oddities, while phones showed these thin line icons). The drawings are the phone theme's
// (round 7, "one icon style: thin line icons, never emoji"), moved here unchanged so each platform masks the same picture per page.
// lineIcon(k) gives the mask image for page k; LINE_ICONS lists every page that has one.
// =====================================================================
const LINE_ICONS={
  search:'<circle cx="11" cy="11" r="6.5"/><path d="M20 20l-4.3-4.3"/>',
  settings:'<path d="M4 7h9M18 7h2M4 17h3M12 17h8"/><circle cx="15.5" cy="7" r="2.3"/><circle cx="9.5" cy="17" r="2.3"/>',
  cooler:'<rect x="3" y="8" width="18" height="12" rx="2"/><path d="M3 12.5h18M9 8V5h6v3"/>',
  map:'<path d="M3 6.5l6-2.5 6 2.5 6-2.5v13.5l-6 2.5-6-2.5-6 2.5z"/><path d="M9 4v13.5M15 6.5V20"/>',
  shop:'<path d="M14 3v10.5a4 4 0 1 1-8 0V12"/><path d="M14 3h3.5"/><path d="M6 12l-2 2"/>',
  rods:'<path d="M4 20L19 5"/><path d="M19 5c1.6 4 1.4 8.5-1 12"/><circle cx="18" cy="18" r="1.4"/><path d="M8 16l-2-2"/>',
  skills:'<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.6l-5.3 2.8 1.2-6-4.5-4.1 6-.7z"/>',
  paths:'<circle cx="12" cy="12" r="9"/><path d="M15.5 8.5l-2 5-5 2 2-5z"/>',
  aquarium:'<rect x="3" y="4" width="18" height="16" rx="2.5"/><path d="M6.5 12c2-2.6 5.6-3 8-.6l2-1.6v4.4l-2-1.6c-2.4 2.4-6 2-8-.6z"/><path d="M3 17h18"/>',
  trophy:'<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H5a3 3 0 0 0 3 4M16 6h3a3 3 0 0 1-3 4M12 13v4M8 20h8"/>',
  journal:'<path d="M5 5a2 2 0 0 1 2-2h12v15H7a2 2 0 0 0-2 2z"/><path d="M5 20a2 2 0 0 0 2 1h12v-3M9 7.5h6M9 11h4"/>',
  events:'<path d="M5 21V4M5 4h12l-2.2 4L17 12H5"/>',
  bounties:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V2.5h6V4M9 10h6M9 14h6M9 18h3"/>',
  feats:'<circle cx="12" cy="15" r="5"/><path d="M8.5 3l3.5 7 3.5-7M12 13v4"/>',
  pass:'<path d="M2 15c3-3 5-3 8 0s5 3 8 0 3-2 4-2"/><path d="M2 9c3-3 5-3 8 0s5 3 8 0 3-2 4-2"/>',
  games:'<circle cx="12" cy="10" r="7"/><path d="M12 3v14M5 10h14M7 5l10 10M17 5L7 15M8.5 21l3.5-4 3.5 4"/>',
  home:'<path d="M3 11l9-7 9 7"/><path d="M5.5 9.5V20h13V9.5M10 20v-5.5h4V20"/>',
  style:'<path d="M8 4L3 7l2 4 3-1v10h8V10l3 1 2-4-5-3c-1 2-7 2-8 0z"/>',
  pets:'<circle cx="6" cy="11" r="1.8"/><circle cx="10" cy="6.5" r="1.8"/><circle cx="14" cy="6.5" r="1.8"/><circle cx="18" cy="11" r="1.8"/><path d="M8 17.5c0-3 2-5.5 4-5.5s4 2.5 4 5.5c0 2-2 2.5-4 2.5s-4-.5-4-2.5z"/>',
  stats:'<path d="M4 20V11M10 20V5M16 20v-7M2 20h20"/>',
  save:'<path d="M5 4h11l3 3v13H5z"/><path d="M8 4v5h7V4M8 20v-6h8v6"/>',
  dash:'<rect x="3" y="3" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="2"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="2"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="2"/>',
  bait:'<path d="M12 3v9a4 4 0 1 1-8 0v-1"/><path d="M12 3h3"/><path d="M4 11l-2 2"/><path d="M15 14c2-1 4 0 5 2"/>',
  quests:'<circle cx="12" cy="12" r="8.5"/><path d="m15.5 8.5-2.2 4.8-4.8 2.2 2.2-4.8z"/>',
  oddities:'<path d="M8 3h6v8l5 3.5V20H6.5L5 18v-4.5L8 11z"/><path d="M8 7h6M5.5 16h13"/>',
  prestige:'<circle cx="12" cy="13" r="6.5"/><path d="M9.2 10.6a3.4 3.4 0 0 1 3-1.8"/><path d="M12 3.5v2M6.2 5.6l1.3 1.5M17.8 5.6l-1.3 1.5"/>'
};
LINE_ICONS.waters=LINE_ICONS.map; LINE_ICONS.locs=LINE_ICONS.map;
const lineIcon = k => 'url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="black" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+LINE_ICONS[k]+'</svg>')+'")';
