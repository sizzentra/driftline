# Driftline: review context for Codex
(A condensed version of the project rulebook CLAUDE.md, kept by Claude. CRITICAL reviews also get the full CLAUDE.md.)

## The game and the team
- A cozy 2D side-view fishing game in the browser; installs as an app (service worker, offline, self-updating) on PC, Android and iPhone. Fishing is the core; everything else supports it. Light humour, never the focus.
- The director (a non-programmer) owns the vision and every look, feel and balance decision. Cam (a friend) tests on a Pixel 10; the director plays on an iPhone 16 Pro Max and on PC full screen at 1920x1080. Claude is the lead developer and the only one who changes code.
- Version state: live 0.4.8.9.x; the test builds are 0.4.9 on the way to 0.5.

## Architecture
- No framework, no bundler, no npm. `build.ps1` concatenates `src/shell_top.html` + a shared `$core` list of files + the platform's `$layers` + `e_ui.js` + `shell_bottom.html` into ONE script (one IIFE) per platform: `site/pc.html`, `android.html`, `ios.html`, plus a router `index.html`. `-Preview` builds the test copies (`site/next/`, `testapps/`) and adds test hooks (`bn_qa04.js`).
- **File order is load order.** Files are named so they sort roughly by load (`a3_plat.js` early, `b_data.js` data, `c_logic.js` core logic, `d*`, `e_ui.js` last). Code that runs while the page loads cannot use anything defined further down; `e_ui.js` comes after the platform layers.
- **Platform code lives only in its folder**: `src/pc/`, `src/mobile/` (Android + iPhone share one phone layer), `src/android/`, `src/ios/`. Shared files may not gain platform mentions. A platform change is scoped by body class (`pch-on` / `pc-fhd` PC, `phone-land` phone sideways, `phone-app` narrow windows). Phones are landscape-only and always full screen; Android draws 60 fps, iPhone its natural rate.
- **Global state:** `S` = the save (progress, owned items, settings that travel), `G` = the live game state (current cast, fish on the line, fight, scene). `SP` = the species list, `SPI` = species by id, `LOCS` = waters.
- **Extending functions (F6, 2026-11-27):** never wrap a function by reassigning it. `stepOn('name', step)` (`a3_plat.js`) registers a step; the owner runs its steps in load order with `thenRun('name', value, ...args)`. Around a function: `{before(){...}, after(t){...}}` (renderPanel through `panelStep`, showCard, landFish, renderCooler, menuTidy2); on a value: `(v, ...args)=>v2` (bonus, catchW, rollFish, aqFishBase, aqBuffsOf).
- **Bonuses:** `bonus(k)` sums buffs, aquarium, pets, rod and the steps (relics, events, feats groups, paths, voyage boons), with caps. The favourite pet gives its full bonus, the companion `compShare()` (50% + 2% per bond level). Ceilings that must hold after every bonus: line tension 60%, temper 70% (qc 288).
- **Saves:** `localStorage` key `driftline-save-v1` (preview: `driftline-save-next`). Loading is ONE function, `migrate()`, and saving is ONE function, `save()`, both in `c_logic.js`; a new save rule is a step inside them, never a wrapper. `fresh()` and the part of `migrate()` above its `coreOnly` line use only plain values or `b_data.js` constants (it runs at the first read, before later files exist). New save fields also go in `ck_bootfix.js` keys. Old saves must always still load (some players have saves from early versions); a damaged save without a field must get a sane default.
- **Panel buttons:** `data-act` attributes; one table, `actOn('name other', fn)` (`d2_extra.js`), `fn` returns 'render', 'skip' or undefined. One action has one owner.
- **Page drawing:** one `renderPanel` (`e_ui.js`); steps via `panelStep({before, after})`; a page's finishing touch via `pageDone(tab, fn)`.
- **Feature switches:** `FEATURE` in `b_data.js` turns a feature off without deleting it (controller off; fightFeel, inspect, boardwalkExtras, installWelcome on).
- **Error reporting:** a catch that carries on calls `oops('file:what', e)` (`a3_plat.js`); silent catches are refused by the build unless marked `/* quiet: reason */`.
- **Moving progress:** save codes `DL1:` + deflate + base64; links `#load=`; 6-digit transfer through ntfy.sh.

## Code rules the build or the team enforce
- Redundancy only goes down: no unused functions, no new wrap layers (`name = function`), no new `display:none!important`, `setInterval` or `MutationObserver`. Edit the owner; build only what is shown; update on change, not by polling.
- Never replace a whole function from a later file and leave the original behind (a platform file overriding a shared default is allowed).
- No regex look-behind `(?<=` anywhere in phone code (older iPhones fail to parse the whole page).
- PC CSS sizes use `calc(N*var(--uvh,1vh))`, never raw `vh`/`dvh`.
- No `!important` on `display` for anything that can sit in a tabbed page.
- One owner per element: one block creates, places and hides it.
- Scene state (night, weather, pose) is put back by the code that set it.
- When a feature moves, its old builder and hiding rules are deleted in the same change.
- A 2D side view: everything is drawn as seen from the side; attachments are placed from the real outline, never guessed offsets.

## Performance requirements
- Smooth over frugal where the measured cost is small; phones throttle only what measurements show is costly.
- Look for work done twice, work every frame that could be cached or event-driven, and work for things not on screen. Per-frame allocations, rebuilding paths or filtering the species list in the draw loop, canvas filters/shadows/clipping and offscreen compositing are the usual costs. The iPhone (Safari) sizes and draws differently from Chrome.

## Approved decisions (do not recommend reversing; report a defect if one causes it)
- Balance numbers, timings and looks are the director's (often marked "Feel call"). Report a calculation that does not do what its comment, its on-screen text or the documented rule says, not a number you would choose differently.
- Rods: one stat per rod, no two rods share a stat, levels raise only the rod's own stat, Bamboo has none; every rod has 3 attachment slots; tackle and rod levels share one coin curve up to 35 million; rod levels also cost Scales (10 to 1,000); Line tops out at 200 lb; resting is one fixed wait (6 min 30 s, 1 min 45 s with Lazy Days maxed).
- Feats: 185 feats in twelve groups; every feat gives exactly 1 skill point, no coins or crates (a feat's pet or rod stays); finishing a group gives +30% to that group's stat (Pets doubles pet bonuses).
- Bounties are the one thing to chase (daily tasks and weekly quests removed); a bounty pays Scales or a Nibble crate (the player picks), never coins; three bounties per water; reward follows effort (`bountyEffort`); Nibble odds 38/30/18/8/5/1 Common to Mythic; the Bounty Ledger relic gives both rewards.
- "Rare bonus" is called "rare fish chance"; "junk chance" reads "oddity chance". American spelling in game text.
- Streaks: a fish that bit and got away ends the catch streak (On a Roll maxed keeps half); a missed ordinary bite and reeling in early never do. **Missing every try at a hotspot ("the fish got your bait") also breaks the streak on purpose** (Cam's list #10; the Second Bite skill at full rank protects it). Do not report that as a bug.
- No easy way to delete progress: reset needs a typed DELETE and makes a backup first.
- Exclusive gift pets (Lily, Dax & Niko) unlock only with private codes; their codes are redacted in what you see.
