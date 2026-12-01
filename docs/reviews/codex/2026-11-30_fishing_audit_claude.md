# Driftline fishing system audit (Claude, read-only)

Date: 2026-11-30. Working tree as found (branch `main`, uncommitted character work present; none of it is in the audited files).

## Scope

Read in full: `src/n_play.js`, `src/c2_fightfeel.js`, `src/cg_paths.js`, `src/ch_voyage.js`, `src/bc_voyage036.js`, `src/bs_rules05.js`, `src/bk_events036.js`, `src/bl_hunts04.js`, `src/cf_foods.js`, `src/a3_plat.js`; `src/c_logic.js` in full except the middle of the FEATS table (lines 419-568 skimmed: they are feat definitions, not fishing logic).
Read partly: `src/d3_update.js` (lines 1-150 and 437-736: rods, attachments, rodBonus, rod actions, backups, prizes; the long patch-notes text in between skipped), `src/b_data.js` (RAR, LOCS, BEH, GEAR, TACKLE_COST, ROD_RARE, BAIT, PERKS, WEATHERS, BK/AQ_KEYS/BONUS_CAP, the species table shape; species data checked with grep/awk).
Looked up for context only (outside scope, to confirm a path): `e_ui.js` (set sail, unlock/goto, claim, canRetire), `d5_v16.js` (spec, maxed, MASTERY_FX), `d8_v21.js`, `au_fix034.js` (rarBase, demandSp), `al_decor04.js`, `ce_nibbles.js`, `cn_waterart.js`, `cm_waters.js`, `r_rest.js`, `bm_ui04.js` (FEAT_CATS_REF, HUD tick), `build.ps1` (core file order, which decides the order of `stepOn` steps).

Severity: critical = breaks the game or loses data; important = a real bug or cost players would notice; minor = small but real.
Kind: confirmed_bug = traced end to end; suspected_issue = depends on runtime state or timing; recommendation = design / maintainability.

No critical findings.

---

## Important

### C1. Paths keep working below their fork's level after setting sail (only the old five forks are gated)
- File: `src/cg_paths.js`, `pathChosen` line 70, `pathMul` line 71, `pathAdd` line 72, `pathSave` line 73, the `bonus` step lines 76-78. Compare `src/d5_v16.js` line 25 (`spec`).
- Severity: important. Kind: confirmed_bug.
- Explanation: Setting sail (`e_ui.js` line 309) resets `S.lvl` to 1 and keeps `S.specs`. The rule written in the game (set-sail card, `ch_voyage.js` line 124: "You keep your Paths (each works again once you reach its level)") and in `spec()` ("a chosen path works again once you reach its fork's level") is honoured only by code that asks `spec(id)`. Every newer path's effect goes through `PATH_FX` and `pathChosen()`, which is `Object.values(S.specs).filter(Boolean)` with no level check.
- Evidence: `function pathChosen(){ return S.specs ? Object.values(S.specs).filter(Boolean) : []; }` and `pathMul` loops `for(const id of pathChosen())`. `spec` by contrast: `return !SPEC_TIERS[ti]||S.lvl>=SPEC_TIERS[ti].lvl`. Walk-through: a player with Mythic Heart (fork level 75) and Pathfinder (65) sets sail; at level 1 of the new voyage `catchW` still multiplies mythic weights by `pathMul('mythic')` (1.5 x rank), `rollFish` still multiplies mythic value by `pathMul('mythval')`, `unlockNeed()` still uses `pathMul('unlock')` (0.7 at rank 0), Show Tank still adds +30% `tank`, Thrifty still saves bait, and the +1% sale price and XP per path rank (line 77) still applies. Stormchaser/Rainmaker/Skywatcher and the old five forks (which use `spec()`) are correctly off until their level.
- Player impact: two-speed rule: half the Paths ignore the level reset, so a fresh voyage starts with the strongest late-game paths active, which contradicts the text the player is shown.
- Correction: give `pathChosen()` the same gate as `spec()` (only ids whose fork `SPEC_TIERS[ti].lvl <= S.lvl`), or add an `active` helper used by `pathMul`, `pathAdd`, `pathSave` and the bonus step. Keep path XP counting as a separate decision.
- Regression risk: yes, intentionally a balance change for every voyager (fresh voyages get weaker); the Paths feats use `pathChosen().length` (c_logic 563-567, cg_paths 118-120) and would change meaning if the shared function is gated, so gate in a new function and leave the feats on the ungated list.

### C2. Bonus lookups recompute the whole aquarium several times per frame (O(N^2) per call, O(N^3) for income)
- File: `src/c_logic.js` `bonus` line 144, `aqSum` line 138, `aqNet` line 136; `src/n_play.js` `titleAura` line 14, `aqBuffsOf` line 31; callers `src/c2_fightfeel.js` `fightNew` lines 144, 150, 156, 195, 197; `src/c_logic.js` `update` line 623 (`hotRate`), `fishRate`/`tankRate` lines 575-576.
- Severity: important. Kind: suspected_issue (the work is certain from the code; the frame-time cost on phones was not measured).
- Explanation: `bonus(k)` has no cache. Each call runs `aqSum(k)`, which for every tank fish builds a fresh buff list through `aqBuffsOf` (a new array, new entry objects, four `aqBuffsOf` steps, one of which loops the decorations) and calls `titleAura()`, which loops the whole tank again; when any titled shiny is present `aqNet` also copies every entry with `Object.assign`. Then `rodBonus` (array filter + slice), and five steps (paths build a new array with `Object.values`, voyage loops 11 relics with `includes` and 32 milestones for `rare`, events call `Date.now()` per event).
- Evidence: per frame of a fight, `fightNew` calls `reelSpeed()` (bonus reel), `anglerStr()` -> `tensionMult()` (bonus tension), `tempMult()` (bonus calm), `tensionMult()` again for `tm` and again in the between-moves tension rise: 4 to 5 `bonus()` calls. With a full 24-fish tank (`aqCap()` = ceil(16 x 1.5)) that is about 5 x 24 x 24 = 2,900 inner iterations and several hundred short-lived objects per frame, about 30,000 allocations a second at 60 fps, in the one moment (a fight) that must stay smooth. Outside fights `hotRate()` calls `bonus('hot')` every frame while no hotspot is up. `tankRate()` calls `fishRate` per fish and each calls `bonus('tank')`: O(N^3), about 14,000 iterations per call, run by `e_ui.js` line 6 (`accrue` interval) and the HUD tick in `bm_ui04.js` line 753 every 1.5 s. Also per frame: `ffGrip`/`ffStam` hash the species id string (lines 247-249).
- Player impact: steady GC pressure and frame time on phones during fights, growing with the aquarium; likely invisible on PC.
- Correction: cache `aqSum` per key, invalidated when the tank, decorations, nibbles or titles change (or simply per frame: a frame counter checked at the top of `bonus`); cache `titleAura()` once per `aqSum` pass instead of once per fish; cache the two species traits on the fish object at hook time. Shown numbers must keep using the same function, so a per-frame memo inside `bonus` is the least risky.
- Regression risk: low if the memo is per frame (values can only lag by one frame); a change-driven cache needs every writer of tank/decor/nibble state to invalidate it.

---

## Minor

### C3. Market Rush gives less than the "true +30%" it promises
- File: `src/bk_events036.js` lines 18 and 65.
- Severity: minor. Kind: confirmed_bug.
- Explanation: The comment says "a true +30% of your sale price, whatever your level". The formula is `.3*(sellBase()+_bonus_036('sell')+featCatBonus('sell'))`, where `_bonus_036` is `bonus(k, BONUS_N_036)`, the bonus before this file's step. By core load order (`build.ps1`) only `bc_voyage036.js`'s step comes before; the later steps that add sale price are left out: the Pets group doubling of a sell pet (`bs_rules05.js` line 16, `petSum(k)*featCatBonus('pets')`), the +1% per path rank (`cg_paths.js` line 77) and the Sea Glass relic +10% (`ch_voyage.js` lines 56 and 74). This is the same class of bug as qc 257 (fixed only for the Feats part).
- Evidence (worked example): sellBase 2.0, a +12% sell pet with the Pets group done (+12% more), Collection group +30%, Sea Glass +10%, three paths at rank V (+15%). Normal multiplier = 2 + .12 + .12 + .3 + .1 + .15 = 2.79. Rush adds .3 x (2 + .12 + .3) = .726. 3.516 / 2.79 = 1.260: +26%, not +30%.
- Player impact: a few percent less during Market Rush for late players; the event text says 30%.
- Correction: compute the rush as `.3*(sellBase()+bonusWithoutRush('sell'))`, i.e. evaluate every bonus step except the events step (for example give `bonus` an `except` index), instead of re-listing sources by hand.
- Regression risk: low; Market Rush becomes slightly stronger for players with those sources.

### C4. A missed hotspot bite loses the hotspot's shiny promise
- File: `src/n_play.js` `rollFishCore` line 75; `src/c_logic.js` `update` lines 614-615.
- Severity: minor. Kind: confirmed_bug.
- Explanation: The catch is rolled when the bite starts (`G.pend=G.forced||chooseCatch()`), and `rollFishCore` clears the promise at roll time (`if(G.hotShiny) G.hotShiny=false;`). If the bite is missed and the player has another try (`G.missN<tries`), `G.pend=null` and the next bite rolls again, now without `G.hotShiny`. `G.hotMin` (the hotspot's rarity floor) is kept, so only the shiny part is lost. The same happens when the Trophy Weigh-in challenge is started while waiting in a sparkling hotspot: its setup calls `chooseCatch()` 1,440 times (`bk_events036.js` line 39), and `chalgo` is allowed in the `waiting` state (line 103).
- Player impact: "about 1 in 20 also promises a shiny (rising sparkles)" is not kept after a missed try; most likely to hit players with Second Bite / Quick Reflexes extra tries.
- Correction: clear `G.hotShiny` when the fish is hooked (in `hookIt`) instead of in `rollFishCore`, and have the weigh-in simulation save and restore it (or roll with a flag that does not touch G).
- Regression risk: low.

### C5. Scales chance rod can lower the Scales from a Rare trophy catch
- File: `src/c_logic.js` `landFishCore` lines 366-367.
- Severity: minor. Kind: confirmed_bug.
- Explanation: Without a Scales bonus the base amount is rounded (`Math.round(scl0)`), so a fractional base of x.5 or more is rounded up; with any bonus the amount is floored and the fraction becomes a chance. The two branches disagree at the .5 boundary.
- Evidence: Rare trophy: `scl0 = 1 x 1.5 = 1.5` -> without the rod `Math.round(1.5) = 2`. With the Abyssal Spire at level 0 (`scales: .15`): `scX = 1.725` -> 1 + a 72.5% chance -> expected 1.725 Scales, 14% less than without the rod. The rod only breaks even from level 7 (.15 + .03 x 7 = .36 > 1/3).
- Player impact: the rod whose only stat is "Scales chance" is worse than no rod on Rare trophies until level 7.
- Correction: use the same rule in both branches (floor plus chance on `scl0*(1+scB)`, which with scB = 0 is an unbiased Math.round replacement), or round `scl0` first and apply the chance only to the bonus part.
- Regression risk: low; changing the no-rod branch to floor-plus-chance changes average Scales by a hair (1.5 becomes 2 only half the time).

### C6. Hotspot oddities and hats never count as hotspot catches
- File: `src/c_logic.js` `finishCatch` line 351, `chooseCatch` lines 308-310.
- Severity: minor. Kind: confirmed_bug.
- Explanation: `if(f.hot) S.stats.hot++` reads `f.hot`, which only `rollFishCore` sets (`hot:G.inHot`). Oddities and hats are built as `Object.assign({kind:'junk', item}, weak)` / `{kind:'hat', ...}`, and `weak` has no `hot` field.
- Player impact: the feats "Water reader", "Ripple sense", "Hotspot hunter" say "(oddities count)", but oddities fished in a hotspot do not count.
- Correction: set `hot:G.inHot` on the junk and hat objects in `chooseCatch` (or count `G.inHot` in `finishCatch`).
- Regression risk: none beyond feats completing slightly sooner.

### C7. Catch Surge skips a milestone when the streak reaches it on an oddity or hat
- File: `src/ch_voyage.js` landFish step lines 87-91; `src/c_logic.js` `landJunk` line 399, `landHat` line 406.
- Severity: minor. Kind: confirmed_bug.
- Explanation: `landJunk` and `landHat` also do `S.streak++`, but the surge check (`S.streak%SURGE_N[rk]===0`) only runs as a `landFish` step. If the 50th (or 40th ... 10th) item of a streak is an oddity, no Surge is given and the next one comes a full interval later.
- Player impact: an occasional missing Catch Surge; more often with Magnet bait and treasure builds.
- Correction: check `S.streak >= next milestone` (store the last surge streak) instead of an exact modulo, or run the check from the oddity and hat landings too.
- Regression risk: low.

### C8. Second Hook never fires on a predator that had a fish in its belly
- File: `src/ch_voyage.js` line 92; `src/c_logic.js` `landFishCore` lines 363-364.
- Severity: minor. Kind: confirmed_bug.
- Explanation: The twin copies `S.cooler[S.cooler.length-1]` only if `last.id===f.sp.id`. `landFishCore` pushes the main fish first and then every swallowed prey fish, so for a predator with prey the last entry is a prey fish and the twin silently does not happen.
- Player impact: the relic's 5% is lower for predators (about 12-25% of predator catches carry prey).
- Correction: copy `G.lastEntry` (already set to the main fish's cooler entry in `landFishCore` line 363) instead of the last cooler element.
- Regression risk: none.

### C9. A tired fish can come in faster than its documented minimum time
- File: `src/c2_fightfeel.js` `fightNew` line 188; comment at line 40 (`TIRED_T`).
- Severity: minor (Feel). Kind: confirmed_bug (code does not do what its comment says).
- Explanation: The comment says a tired fish "comes in from the far edge in no less than this many seconds by rarity" (`TIRED_T:[3,5,8,8,8,8]`). The cap is `FF.FAR_M*fast/FF.TIRED_T[tk]`, so the minimum time is `TIRED_T/fast`, and `fast` is above 1 for common to epic.
- Evidence: common, not over-strong: `fast = (1+.6)/1 = 1.6`, cap = 40 x 1.6 / 3 = 21.3 m/s -> 40 m in 1.9 s (claimed 3). Uncommon 3.4 s (claimed 5), rare 6.8 s, epic 7.4 s (claimed 8); legendary exactly 8; mythic 9.1 s. The cap only binds with strong gear (a maxed reel with bonuses is well above 21 m/s).
- Player impact: with top gear, tired commons to epics come in 25-40% faster than the tuned floor.
- Correction: decide which is intended; if the floor is, use `FF.FAR_M/FF.TIRED_T[tk]` for the tired cap (keep `fast` in the reel term only). This is a Feel call for the director and Cam.
- Regression risk: a feel change for maxed players; measure with `__ffSim`.

### C10. A swallowing predator inherits part of the first fish's fight state
- File: `src/n_play.js` `eatTick` line 59; `src/c2_fightfeel.js` `ffInit` lines 99-107.
- Severity: minor. Kind: confirmed_bug (for the Second-wind counter; the rest is traced but harmless or a feel question).
- Explanation: The swap resets stamina, tension, temper, run state, `fightT`, `surge` and `surgeN`, but not the new fight's fields set in `ffInit`: `G.swN` (Second winds used), `G.ffA` and `G.dive` (a move in progress), `G.dd` (dive line), `G.surge3`, `G.dartLeft/jumpLeft`, `G.d0`.
- Evidence: the first fish is rarity 0-2 (`hookIt` line 337) and can already have used Second winds (`SW_EXTRA[2]=1`, so `swN` up to 2). The predator can be up to rarity 4. In `fightNew` line 204-205, `n = G.swN`: with n = 1 the predator never gets its guaranteed first Second wind (`SW_FIRST[4] = .75` after 10 s) and goes straight to the 50/50 flips at 0.5; with n = 2 a legendary predator has only its last, 25% wind left.
- Player impact: a predator's fight differs depending on how the first fish was fought; small.
- Correction: in `eatTick`, when `fishNew()`, reset `G.swN`, `G.swUsed`, `G.tiredT`, `G.swStep`, `G.swNext` (and end a dive/surge3 in progress) the same way `ffInit` does, or call a small `ffReset` shared by both.
- Regression risk: low.

### C11. A missed hotspot bite resets the Steady Hands challenge, a missed ordinary bite does not
- File: `src/bk_events036.js` line 130 (endFight wrapper) and line 34 (hint); `src/c_logic.js` `update` line 615, `endFight` line 344.
- Severity: minor. Kind: confirmed_bug.
- Explanation: the wrapper resets the count for every `kind` except `'caught'` and `'nohook'`. A last missed try in a hotspot ends with `endFight('baited')`, so it resets the count; the same miss outside a hotspot ends with `'nohook'` and does not. The challenge hint says "only a hooked fish that gets away resets the count", and a `baited` fish was never hooked.
- Correction: exclude `'baited'` in the wrapper (`kind!=='caught'&&kind!=='nohook'&&kind!=='baited'`).
- Regression risk: none.

### C12. Catch card and toasts show fixed multipliers that paths change
- File: `src/c_logic.js` `landFishCore` line 372; `src/n_play.js` `eatTick` line 60, `rollFishCore` lines 81-83.
- Severity: minor. Kind: confirmed_bug (display only).
- Explanation: The card says "Swallowed your catch: x1.5 coins" and the toast "for 50% more coins", but the value uses `1.5*pathMul('eatval')` (Leviathan: x2 at rank 0, x2.25 at rank V). The card says "Trophy size x1.5", but the value uses x2 with the Trophy King path (`spec('trophyking')?2:1.5`). The hybrid badge prints `'x'+f.hx` where `hx = HYBRID_IN_RANGE[r]*pathMul('hx')` is not rounded, so with Purist ranks it can print long decimals (suspected: depends on floating-point results, not observed).
- Correction: print the multipliers actually applied (store them on the fish when rolled) and round `hx` for display.
- Regression risk: none.

### C13. Bait in use can be switched between the bite and the hook (bait not spent)
- File: `src/c_logic.js` `update` line 614 (roll at bite), `hookIt` line 333 (spend at hook); `src/e_ui.js` lines 303 and 332 (`usebait`, bait select, no state guard).
- Severity: minor. Kind: suspected_issue (the code path is certain; whether it is practical depends on the bite window and the menu pausing the bite).
- Explanation: the fish is rolled with `BAIT[S.baitSel]` when the bite starts; the bait spent in `hookIt` is whatever `S.baitSel` is at the hook. Switching to worms during the bite (the notes say a bite pauses while a menu is open) keeps a fish rolled with Myth Bait / Golden Chum and spends nothing. Repeating it makes rare baits last forever.
- Correction: remember the bait on the pending catch (`G.pendBait = S.baitSel` next to `G.pend`) and spend that one in `hookIt` and `endFight('baited')`; or refuse bait changes outside `idle`.
- Regression risk: low.

### C14. Unlocking a water and changing rods are allowed mid-cast and mid-fight
- File: `src/e_ui.js` line 313 (`unlock` sets `S.loc=k` with no `G.st` check; `goto` on line 314 refuses with "Reel in your line first"); `src/d3_update.js` lines 706 and 709 (`rodeq`, `rodatt`, no state check).
- Severity: minor. Kind: suspected_issue.
- Explanation: unlocking moves you to the new water while a line is out: the next bite rolls from the new water, and a fight in progress switches `ffAvg(S.loc)`, `waterDeep(S.loc)` and the swallow pool (`maybeEatEvent` uses `S.loc`) to the new water. Changing rod or attachments during a paused fight changes reel, grip and tension bonuses live while the spool length (`G.maxOut`) stays from the old rod.
- Correction: apply the `goto` rule to `unlock` (unlock without moving, or move only when idle), and refuse `rodeq`/`rodatt` while `G.st` is `bite`/`reeling`/`landing`.
- Regression risk: low.

### C15. Feats group bonuses are cached by feat count only
- File: `src/bs_rules05.js` `featCatBonus` line 14.
- Severity: minor. Kind: suspected_issue.
- Explanation: the cache key is `Object.keys(S.feats).length`. When `S` is replaced by another save with the same number of feats but different groups completed (backup restore, cloud load, save code, transfer), the old group bonuses stay until the next feat. `logPts` (c_logic line 172) already guards against this by also comparing `S` itself.
- Correction: add `featBonusCache.s!==S` to the check, as `logPts` does.
- Regression risk: none.

### C16. Oddity snag rate treats junk (tier 0) like tier 1
- File: `src/c_logic.js` `snagFight` line 656.
- Severity: minor. Kind: confirmed_bug (small).
- Explanation: `oddK=NF?1.3-.15*((G.fish&&G.fish.item&&G.fish.item.t)||1):1`. For tier-0 junk `t` is 0, so `||1` makes it 1: junk and tier-1 finds both get 1.15, and the "rarer, heavier finds snag more often" scale loses its first step. The reel speed on the same line uses `||0`. (Hats have no `item`, so `||1` may have been meant for them.)
- Correction: `const t=G.fish&&G.fish.item?G.fish.item.t|0:1;` and use `t` in both places.
- Regression risk: junk snags slightly less often (Feel).

### C17. Prismatic shinies get extra XP from the shiny divisor
- File: `src/c_logic.js` `landFishCore` line 360.
- Severity: minor. Kind: suspected_issue (may be deliberate).
- Explanation: `Math.sqrt(f.value/(f.shiny?4:1))` undoes the shiny x4 value before the XP formula, then applies its own x2. A prismatic fish is worth x15 (`PRISM_VALUE`), but is still divided by 4, so its value term is sqrt(15/4) = 1.94 times a normal shiny's before the x2. Nothing in the comments says prismatic XP should be higher than shiny XP through this route.
- Correction: divide by `f.shiny===2?PRISM_VALUE:f.shiny?4:1` if the intent is "undo the shiny multiplier"; otherwise note the intent in a comment.
- Regression risk: lowers prismatic XP if changed.

### C18. Title legacy also raises XP
- File: `src/c_logic.js` `coinMult` line 128 and `xpMult` line 148; `src/n_play.js` lines 11, 15, and the card text at c_logic line 372.
- Severity: minor. Kind: confirmed_bug (text vs effect).
- Explanation: `titleLegacy()` is described as "+1% coins on every voyage" (card: "New title: +1% coins on every voyage"), but `xpMult()` is built on `coinMult()`, which includes `titleLegacy()`. Old pearls and voyage Legacy are described as "coins and XP", so they match; the title part does not.
- Correction: either say "coins and XP" on the card, or subtract `titleLegacy()` in `xpMult` as is already done for the Pearl shop gold level.
- Regression risk: none for the text fix.

### C19. Every-rod attachment list is not de-duplicated
- File: `src/d3_update.js` `rodAtts` line 495, `rodatt` action line 709; `src/bo_guard04.js` line 11 (only checks the `slot:id` shape).
- Severity: minor. Kind: recommendation (the normal UI filters duplicates out).
- Explanation: `rodAtts` filters unknown and unowned ids but not repeats, and `rodBonus` adds each listed attachment. A duplicate (from a crafted button, a preset bug or an edited save) counts twice.
- Correction: `[...new Set(...)]` in `rodAtts`, and validate `a` and the slot index in the `rodatt` action.
- Regression risk: none.

### C20. Golden Hour and Shoal Run add to the bonus, so "twice as common" is not always x2
- File: `src/bk_events036.js` lines 16-17, 66; `src/c_logic.js` `shinyChance` line 303, `biteSpeed` line 299.
- Severity: minor. Kind: recommendation.
- Explanation: Golden Hour adds +1 to `bonus('shiny')`; shiny chance uses `(1+bonus('shiny'))`. A player who already has +100% shiny gets (1+2)/(1+1) = x1.5, not the "Shiny fish twice as common" in the text; the 15% cap can also swallow it. Shoal Run (+60% bite) works the same way. This follows the director's "increased, not base" rule for Feats; Market Rush was deliberately made a true +30%, so the three events now behave differently.
- Correction: decide per event (Feel call) and make the text match ("+100% shiny chance" if it stays additive).

### C21. Predator detection by name substring catches non-predators
- File: `src/n_play.js` `PRED_RX` line 22, `isPredator` line 23 (also used by `cf_foods.js` line 15 for favourite foods).
- Severity: minor. Kind: recommendation.
- Explanation: unanchored substrings: `leafydragon` (a leafy seadragon, r3) matches `dragon`, `charcoalcat` matches `char`. These become predators: they can carry prey, can be the swallowing predator, and get meat favourite foods.
- Correction: word-boundary or explicit list (`/(^|_)(pike|...)/`), or a `pred` flag on the species data.
- Regression risk: changes favourite foods (which are worked out from the same function) for the affected species; the Fish Log shows favourites, so tell players.

### C22. Small maintainability items in the scope
- `src/d3_update.js` line 469: `ROD_SC` holds Scales prices for rods that no longer exist (`pondrod`, `reefrod`, `emberrod`, `starrod`). Line 506: `rodBonus` still adds a rod `night` stat ("Willow Rod") that no rod has since the rework. Dead data; harmless. Kind: recommendation.
- `src/n_play.js` `journalAdd` lines 93-97 rebuilds the journal entry from a fixed field list, dropping any other field; `cf_foods.js` line 28 has to wrap it to put `fav` back. A new journal field would be silently wiped on the next catch. Correction: start from `Object.assign({}, j)`. Kind: recommendation.
- `src/c2_fightfeel.js` line 71-72: the Feel lab values loaded from `localStorage` (`dl-feel2`, test builds only) are not clamped to `FEEL_KNOBS` ranges; `len: 0` divides by zero in the stamina drain (line 191: no crash, the fish is instantly tired). Kind: recommendation (test builds only).
- `src/c_logic.js` `checkFeats` line 569 evaluates every unfinished feat after each catch, oddity, snap and pet tap; several feats filter the whole species list per water (`set_` feats, `legall`, `kinds`), about 40,000 iterations per call late in the game. Fine on PC; worth caching on phones. Kind: recommendation.
- `src/bk_events036.js` line 39: starting Trophy Weigh-in simulates 1,440 catches synchronously (each filters the species list), a visible pause on slow phones; it also mutates `G.hotShiny` (C4). Kind: recommendation.

---

## Checked and found fine

- `stepOn`/`stepsRun`/`thenRun` (a3_plat.js): befores run last-to-first, afters first-to-last, `'drawn'` short-circuit as documented; the four landFish steps (events, hunts, paths, voyage) all read `G.fish` in `before`, so they see the fish before `landFishCore` clears it.
- `bonus(k)` cap order: the base sum is capped, then the steps, then capped again at the end, so tension 60% and temper 70% hold whatever the step order (bc and bs steps do not cap themselves, but the final cap covers them). `tensionMult()` can never reach 0 (Steady Hands max 10 x 4% and the 60% cap give 0.24 at least), so `anglerStr()` never divides by zero; `tempMult()` floors at 0.25.
- Tension skills raising Angler strength and also cutting tension directly in the fight is the documented C30 rule ("Angler strength comes from your Line and skills that lower tension"), not double counting by mistake.
- All pet, aquarium and attachment bonus keys are consumed somewhere; no bonus key is given that nothing reads (hook and spool attachments are read through `rodHook`/`rodSpool`, the rod-only stats through `rodBonus`).
- Rarity roll: `rareMul` never boosts commons (`f=0`); hunts, foods, new-species chance, Mythic Heart and Kraken are `catchW` steps, so the roll and every on-screen odds number share them; `catchOdds` restores bait, rod and perks in `finally`.
- Empty pools: every original water has "any"-time fish (checked per water), so `chooseCatch`'s pool cannot be empty; the hotspot floor and the Lucky every-25th filter fall back when nothing qualifies. No species has `max <= min` (division in `rel` is safe).
- Hybrid value, in-range multiplier, small-hybrid half-loss (`hyWeightK`) and their aquarium counterparts follow their comments; trophies are never hybrids.
- Catch-up pricing (`waterCatchUp`) with end-game waters: their species are built from Starfall's numbers, so an end-game water as the newest open water does not distort earlier waters' prices.
- `voyApplyCooler` rebuilds from `COOLER_BASE` every time, so the milestone, Wide Net and Deep Cooler extras never compound across calls.
- Pearl yield: `voyagePearlMult` and `pathMul('pearl')` (which carries the Necklace, Pearl Sense and milestones via `voyMul`) multiply different things; no double count.
- Bounty rewards: `bountyPay` matches its comment (10-60 Scales, 4-10 Nibbles); `NIB_CRATE` sums to 100; the claim action only accepts `sc`, `cr` or `both`, so a missing pick cannot pay both.
- Old saves: `migrate` clamps gear levels to the current lists, drops unknown species/rods/perks, folds per-species Nibbles into rarities, rebuilds `voyCatch` and `titled` for saves without them; `cleanHunts`, `pathsClean`, `voyClean` run as steps. `fresh()` has every field the fishing code reads (`castN`, `voyCatch`, `tokens`, `rods`, `atts`, `specs`, `boons`, `pshop`).
- Travel (`goto`), setting sail (`canRetire` requires `G.st==='idle'`) and the cloud load (`initCloud` only when idle) cannot happen mid-fight.
- Fight end conditions: snap after `SNAP_HOLD` at 100% tension, spool at `G.maxOut`, escape after 10 s without reeling, Steady Hands' once-per-fight save; `G.ten` is clamped to 100; `fightNew`/`fight` return to idle if `G.fish` is missing; `drawEat` clears the swallow shadow if the fight ended.
- Second-wind ladder in `fightNew` (first wind by rarity, extra flips 5 s / 3 s / 1 s, the legendary/mythic third at double wait and 25%) matches the comment block; `hookTries` matches Quick Reflexes 5/10 and Second Bite 1/5/10.
- Skill and path texts checked against code: Odd Genes doubling at rank 9 is documented in the max-rank text (`d8_v21.js` line 51); Trophy Hunter max-rank "double Scales" (x3 vs x1.5) matches; Leviathan, Purist, Pathfinder, Snag Master multipliers scale with rank as the Paths page says ("each rank makes a path's effect 10% stronger").
- Prey fish always go to the cooler even past its limit (documented C19); casting is refused when the cooler is full.
