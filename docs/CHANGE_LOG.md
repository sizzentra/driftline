# Driftline change log: what each round changed

The dated record of every round's changes (moved out of docs/SYSTEMS_MAP.md on 2026-11-21, Sharper Tools: the map keeps only what affects what).
New rounds add a section at the bottom. History only: when a change also adds a lasting "what affects what" row, that row goes into SYSTEMS_MAP.md.

## Added in 0.4.8.1
| Piece | Defined in | Shows up in |
|---|---|---|
| `shinyFxDraw(c,t,o)`, `sfxFlare`, `SFX_PAL` (shiny FX library) | `ca_shiny06.js` | still pictures (via fishCanvas/paintFish), fish in the water and tank (`shinyFxWater`, called from `al_decor04.js`), Starry cape twinkles (`l_wear.js`), cosmetics FX (`cb_wearfx06.js`) |
| `A3FXP` anchors (hat / torso / neck transforms) | filled in `g_angler.js` (a3Body) | read by `wearFxDraw` in `cb_wearfx06.js`, called at the end of `drawAngler3` when `o.t` is given (animated) |
| Legs, seat, stance | `g_angler.js` a3Body | every angler drawing (scene, Wardrobe, Boardwalk, Tide Pass, boards, previews) |
| Back items (wings, jetpack, capes, lantern, flag) | `l_wear.js` a3Back | same as the angler |
| Saltmarsh seal | `ao_maps033.js` | Saltmarsh Coast only |
| Phone Aquarium header, Cooler guide | `mobile/pages06.js` | Android + iPhone |
| Phone side panel (sideways) | `mobile/ui_modern06.js` (`#catdock`, `#menuov .secbar`) | Android + iPhone held sideways |

## Round 7e (2026-11-18)
| Piece | Defined in | Rule |
|---|---|---|
| PC Send / Get progress in Settings > Save & codes | `pc/ui_fhd.js` (end: `refreshXfer` wrapper) | the transfer section is drawn by `renderSave` inside Settings on PC, so it must be redrawn there when `XF` changes (core `refreshXfer` only handles the Save page). Live hotfix 0.4.8.2 prepared from tag v0.4.8.1 (PC file only) |
| Phone aquarium tank pacing | `mobile/perf_round6.js` section 2 | every frame at 60 Hz, every other frame at 120 Hz (measured), steady half rate while scrolling. Never a fixed ms cut-off |
| Phone aquarium full-width lists (sideways) | `mobile/aquarium07.js` (`AQ_FULL`, `.aq07-fs`, `.aq07-full`) | hides `.aq07-pin`; list rules must not use `display:...!important` on elements `x_sections.js` hides inline |
| Phone Fish Log Normal / Shiny | `mobile/fishlog07.js` (PC's own is in `pc/ui_fhd.js`) | resets to Normal for each new fish; Shiny only for caught species |

## Versions on live (2026-11-18)
PC is on **0.4.8.2** (PC-only hotfix; tag `v0.4.8.2` marks its source commit, the published file is main `63d9896`). Android and iPhone are on **0.4.8.6.2** (plus live fixes: update bar via version-phone.txt, tag `v0.4.8.6.2-upd`; 60 fps default, tag `v0.4.8.6.2-fps`) (ghost patch: notices below the water chips, badges never cover names, info cards close when a menu opens, Android full screen remembered + default, tester tools; tag `v0.4.8.6.2`), before that **0.4.8.6.1** (patch notes close, Aquarium layout, fps counter; tag `v0.4.8.6.1`), before that **0.4.8.6 "Tidy Up"** (tag `v0.4.8.6`, 2026-11-18 21:00, after the big pre-live QC on both phones at 667/874/956 incl. search, Quests, catch flow and a PC sanity run; same per-platform method: release build, `site/pc.html` + `site/version.txt` restored, only the phone pages + router committed). Before that 0.4.8.5(.1) and 0.4.8.4. Before that 0.4.8.3 (tag `v0.4.8.3`, published 2026-11-18 by building the release and committing only `site/android.html`, `site/ios.html` and the router; `site/pc.html` and `site/version.txt` were restored from HEAD and the phone pages keep the live build stamp `2026.11.18-0315`, so nobody gets an update bar: phones pick up 0.4.8.3 the next time the game opens, since the service worker always loads fresh). **Phone-only rounds never push `site/next` (the PC test app):** restore `site/next` from HEAD before committing and publish phones with `publish_testapps.ps1`. The next release on any platform must be 0.4.8.5 or higher; when PC catches up, it takes the shared changes since 0.4.8.1 (willow, open-sea chop, angler, effects) and needs a full PC test.

## Weather news on phones (0.4.8.3)
`mobile/weather07.js` wraps `toast` on phones: the two weather notices (`e_ui.js` "Weather: ..." when the weather changes, `bq_feat04.js`
"... weather starts in under a minute") become a small line `#mbwx` under the scene chip (pointer-events none, 5 s). Blocked while
`MENU_OPEN`, a popup card (`G.st==='event'`, `#evcard` visible, `ev-open`), a cast or a fish (`charging|flying|bite|reeling|landing`) or the
page is hidden: the newest note waits (1 s check only while one waits) and is dropped if no longer true. Every other notice is unchanged.
Change either weather message's wording: update the two patterns in `weather07.js`. Test hook (`?test`): `__wxNote()`.

## 0.4.9 big patch, part 3 (2026-11-19, test builds)
| System | Files | Touches |
|---|---|---|
| Paths (15 forks, ranks, remove) | `cg_paths.js`; hooks `pathMul/pathAdd/pathSave` inline in `c_logic.js` (junk, hotspots, unlock, pearls, eat, bait use, snag), `n_play.js` (hybrid, prism, hx, eat value), `d3_update.js`/`t_board.js` (spinEvery), `ce_nibbles.js`, `d5_v16.js` (offlineCap, specFee by level), `d7_v20.js` (cozy) | Paths page, bonus(), weather(), catchW, rollFish, landFish, saves (pathXP) |
| Voyages (pearl shop, Boons, milestones, relics) | `ch_voyage.js`; `c_logic.js` coinMult/xpMult/pearlsFor (PEARL_EXP, pearlOld, pshopLv) | Prestige page (PC Waters, phones prestige tab), retire handler, bonus(), pathMul wrapper, saves (pearlOld, pearlMig, pshop, boons, boonPts, boonMig) |
| Boardwalk additions | `ci_boardwalk.js` (wraps bwGamesHTML, addTickets) | Games view, bwEarn pearl cap |
| Tide Pass overhaul + pet colours | `cj_tidepass.js` (PASS_MAX 100 in d7_v20), line/bobber hooks in `d_draw.js` | Pass page, Wardrobe, drawAngler (auras), pets page, Boardwalk chests (petColourPrize), saves (owned.auras/bobs/lines, look.aura/bob/line, passMig) |
| Start-up save pass | `ck_bootfix.js` (LAST in core) | re-runs the full migrate chain on the stored save and copies the keys later rules own |
| Looks | reel hand `g_angler.js` (A3REEL, lefty), wizard `cb_wearfx06.js`, eyes `i_fish.js` (eyeS), faces/hair `cl_faces.js` | every angler/fish drawing |
| New waters | data `cm_waters.js` (BEFORE c_logic: the save loader must know them), scenes `cn_waterart.js`, platforms `cp_plats.js`, fish features `cq_traits.js` | LOCS order, bestLoot (excludes end-game), unlockMet/unlockLine, egOpenAdd, egScale in rollFish |
| Oddities to 300 | `co_oddities.js` (dedupe, ODD_NEW + ODD_SPARE, ODD_ART templates, oddDecor, oddBase, oddKV) | pickJunk, landJunk base, Oddities pages (PC br_pc05 + ui_fhd tier 4 = not found, phones/e_ui data-odd cards) |
| PC display | `pc/ui_display.js`; UIZ in `c_logic.js` resize; viewport units read `--uvh/--uvw` (41 rules) | every PC page; any new CSS on PC must use `calc(N*var(--uvh,1vh))`, never raw vh/dvh |
| Fight meta | `c_logic.js` FIGHT_T / FIGHT_LANDK / FIGHT_TEN_FLOOR / fightTireT; surges from RK≥.15 | every fight; QA "batch 6 fight" |

## Hotfix 0.4.8.9.4 + test builds stamp 2100 (2026-11-19)
| Change | Owner | Affects |
|---|---|---|
| Phone top bar "out of room" also counts a cut Bait name | `mobile/header08.js` fit() `over()`; QA hook `window.__hudFit` (`?test`) | Tasks / Live step-aside order, Bait chip ellipsis (polish08 `#mbbait.stat` may shrink); QA "Bait name is never cut" |
| PC Pets tile styles moved out of the shared file | `pc/ui_pets_find.js` (was `bm_ui04.js`, baseline 75 → 63) | Pets › Find more rows; page tabs hide `.pet-hid` tiles again |
| Live hotfix patch script | `tools/hotfix_0.4.8.9.4.ps1` (site → testapps/hotfix for the phone check, site → site to ship) | live pages only; test copy at /driftline-test/hotfix/ uses the live save |

## Phone notes merged (2026-11-20, test builds)
| Change | Owner | Affects |
|---|---|---|
| Android + iPhone release and test notes in one file each | `mobile/notes_release.js` (`phoneNotes()` picks per-phone lines by `DL_BUILD`), `mobile/notes_test.js` (label by `DL_BUILD`); `src/android/` emptied, `src/ios/notes_*` removed; build.ps1 `$layers` | What's new card and test card on both phones: output identical to before (checked entry by entry), plus two new test card lines |
| QA: Nibbles and Boardwalk prize tests clear Paths first | `bn_qa04.js` | `__qa` on saves with Paths chosen |

## Content standard and its check (2026-11-20, test builds only)
| Change | Owner | Affects |
|---|---|---|
| Content standard (8 rules) | docs/PLATFORM_DESIGN.md "Content standard" | every new or changed card and page, all platforms |
| `__contentQC(o)` (`{extreme}`, `{only:[pages]}`, `{keepOpen}`), `contentQCExtreme()`, `CONTENT_QC_EXCEPT`; `qaAllPages` moved to the top of the QA file (shared by `__qa` and the content check) | `bn_qa04.js` (test builds only, never in a release) | round checklist step 4 |

## Hotfix 0.4.8.9.5 (PC only) + test builds (2026-11-20)
| Change | Owner | Affects |
|---|---|---|
| Rods "In your hands" column scrolls instead of squeezing its cards (the card hid its Upgrade button and attachment slot at full HD) | `pc/ui_fhd.js` (`.fhd-you .fhd-body2 > *{flex-shrink:0}`); live: `tools/hotfix_0.4.8.9.5.ps1` (PC page only; phones copied unchanged) | PC full HD (1800×950 and up) Rods page; PC "what's new" 0.4.8.9.5 |

## One-click sweep (2026-11-20, tools only; no game change)
| Change | Owner | Affects |
|---|---|---|
| Sweep page: every automatic check of round-checklist step 2 in fresh game copies, one report, test save put back, new-since-last-run list | `tools/sweep.html` | the round checklist (CLAUDE.md steps 2 and 8) |
| `POST /report/<name>` (writes `tools/shots/<name>.json`) | `tools/serve_local.ps1` | local testing only |
| Sweep page copied to `site/next/sweep.html`; preview pages opened with `?sweep` record start-up errors and use a 16 ms frame timer (preview only) | `build.ps1` | preview builds |
| Tester tools › Run every check (link to the sweep; on phones it opens the published page, so the checks run in the real phone browser) | `src/z_stats.js` (inside `testerHTML`, preview only) | Stats on test builds |
| `__pathsAll()` (a Path in every tier, saved for real; for the #130 start-up check) | `src/bn_qa04.js` (preview builds only) | none in release builds |

## Batch 6, part 3 (2026-11-20, test builds): C10, C13, C20–C31, C36
| Change | Owner | Affects |
|---|---|---|
| An option you pick stays put: the tapped option's screen spot is held through the redraw (and ~0.35 s after) by moving its scroll box; empty room at the end when the page got shorter; lets go on wheel/touch/keys or a preview reveal | `bo_guard04.js` (shared) | every page with option buttons (aria-pressed), all platforms |
| PC preview slot: `pvHintHTML()` "Try before you buy" with invisible copies of the bar's buttons; shown only on PC (`pc/ui_fhd.js`), phone pages skip `.pvhint` | `d6_preview.js`, `d7_v20.js`, `a_head.html`, `pc/ui_fhd.js`, `mobile/aquarium07.js`, `mobile/dock08.js` | pets, Your home, aquarium |
| `pvReveal(id)`: try-on scrolls to the preview only when it is mostly out of sight | `d6_preview.js`, `d7_v20.js` | Wardrobe shop, aquarium, Your home |
| PC pets right column `scrollbar-gutter:stable` | `pc/ui_fhd.js` | PC pets |
| Phone no-name-twice runs again behind the page engine's tab switch | `mobile/polish08.js` | every phone page tab |
| Fights: fish faces its swim direction (G.face), jump wind-up (G.ev 'windup', JUMP_WINDUP), predator line pull (G.strip, EAT_STRIP*), letting go/reeling into runs (RUN_REEL_TEN, RUN_LINE_KG), second wind (SW_*, G.swN/hotT/swT) | `c_logic.js`, `n_play.js`, `d_draw.js`, `mobile/fight08.js` | every fight, both fight messages |
| Boardwalk coins count in full toward pearls (`bwEarn`) | `au_fix034.js`, `ch_voyage.js`, `ci_boardwalk.js` | Prestige pearls |
| Deep Cooler +rank for every cooler level; Strong Arms boon (+2% Angler strength a rank) | `ch_voyage.js`, `c_logic.js` (anglerStr) | cooler size, strength, fight tiring |
| Nibbles per rarity (`nibKey`, `nibFold`, `nibAdd`, `nibRarName`; saves fold species keys in `migrate`) | `ce_nibbles.js`, `c_logic.js`, `ci_boardwalk.js`, `co_oddities.js`, `e_ui.js`, `mobile/quests08.js` | Cooler scrap, Aquarium feed, Fish Log, Boardwalk and oddity prizes |
| Aquarium feeding: fish swim up (`feedMove`), `feedRoll` (fdb/fdi per fish, saved and validated) | `ce_nibbles.js`, `cs_tank.js`, `d2_extra.js`, `c_logic.js` | aquarium income and bonuses |
| Hotspot tiers (`HOT_TIERS`, `hotTier`, G.hotMin/G.hotShiny), colours in drawing and the aim marker | `c_logic.js`, `n_play.js`, `d_draw.js` | catches in hotspots |
| Line levels/prices (C30), water prices by voyage (`LOC_BASE`, `LOC_VOY`) | `b_data.js`, `d5_v16.js` | Tackle, Waters, Quests journey |
| Fish pictures fit by real height (`creatureBox`, `fishFit`) | `d_draw.js` | every fish thumbnail (only tall creatures change) |
| Lily belly-rub paws | `d10_lily.js` | Lily only |
| QA: `__snapQC`, `__strTable`, `__creatureBox`, tests C21–C31 | `bn_qa04.js`, `tools/sweep.html` (Options stay put) | test builds only |

## Batch 6, part 4 (2026-11-20, test builds): C32–C35 hair and maps
| Change | Where | Affects |
|---|---|---|
| C32 curly = the hand-drawn 0.3.3.1 clusters (`drawCurly3`, `CURLY_LOBES`), coils draw the same | `ct_hair.js` (drawHair3 routes curly/coils) | every angler drawing: game, Wardrobe previews, thumbnails, pets' riders |
| C32 hair cut at each hat's own lower edge (`hatClipY`, cached per hat, never above -63.9) for the head hair and the back hair; big hair pressed to `HAIR_HAT_VOL` 1.1 under a hat | `g_angler.js` (both hair clips), `ct_hair.js` | every covering hat × every style; open and full hats unchanged |
| C32 strand texture (`hairTexture`, 13 strokes clipped to the main mass) | `ct_hair.js` | every parametric style; the cost is a few strokes per angler draw |
| C33 Cherry Blossom scene rebuilt: `waFuji`, `waCherry`, `waPagoda`, `waToro`, `waLily`, `waDuck`; ducks replace the koi; petals on the water; gust every 47 s | `cn_waterart.js` | the blossom land cache (redrawn per phase), live layer, reflections |
| C34 Rockies scene rebuilt: Shield rocks, birches, cliff + waterfall (`WA_FALL`), beaver dam and lodge, beavers (26 s cycle), moose (drinks every 23 s), geese (V every 37 s), canoe angler, `waCabin` + `waFlag`, fireweed, clear-water rocks and weeds, `sky()` stars and Milky Way | `cn_waterart.js` | rockies land cache, live layer, sky hook (night only, skipped in gloom) |
| C35 every new map: `WA_MORE[id]` shore/water/live parts called from each scene (`waMore`); moments: Keys dolphins 29 s, Amazon boto 23 s, Farm tractor 61 s, Buffet meatball 33 s, Corporate plane 25 s / helicopter 53 s, Nile crocodile 21 s / caravan 110 s, Circuit glitch 31 s, Olympus Pegasus 41 s; Olympus clouds redone | `cn_waterart.js` | the eight scenes' land caches and live layers |
| C35 homes: wood on bridge/ledge/stilts/haydock/felucca (`waWood`: the starter oak keeps each home's natural wood), a named paint on all ten (`WA_PAINT` → `HOME_PAINT_NAMES`/`HOME_PAINT_PARTS`, drawn with `waPaint` = `homeHull`); the ledge got a canoe | `cp_plats.js`, `bu_home05.js` (`homePaintName`, `homePaintLine`), phone `home06.js`, PC `br_pc05.js` (heading and note) | Your home page on both platforms (Hull paint heading now named per home), try-before-you-buy wood preview (`DOCK_PV`), saves unchanged (`S.dock.wood/hull`) |
| Checks: `__qa` C32 (hair above each hat's edge read from the picture) and C33–C35 (every scene × day/night × t 0–130 s, every home × 72 looks); both proven with planted bugs | `bn_qa04.js` | `__qa` takes ~3 s longer |

## Redundancy counter (2026-11-20, build only; no game change)
| Change | Affects | Check |
|---|---|---|
| build.ps1 counts per build: unused functions (refused), wrap layers, force-hide rules, setInterval, MutationObserver (may only go down; `tools/redundancy_baseline.json`, lowered by the build) | every src file; a new timer, watcher, wrapper or hide rule anywhere refuses the build | planted each of the six once: refused; auto-lower tested |
| Deleted unused: boardwalkBanner (d3_update), clawHTML (d8_v21; the claw machine draws from t_board), pathOn (cg_paths), bountySlots (e_ui), specRow (d5_v16) | nothing: no callers | full sweep |

## Memory fix (#151, 2026-11-20, test builds)
| Change | Affects | Check |
|---|---|---|
| `renderPanel` (e_ui.js) releases the pictures the previous redraw dropped (only those no longer on the page), at the next redraw and once idle | every page on every build; anything that keeps a canvas element off the page and puts it back later would come back blank (none found) | qa memory test; full sweep |
| `drawAngler3` (g_angler.js): only the angler on the water keeps its own scratch canvases; every other picture shares one set per size (`A3SCR`, last 6 sizes) | wardrobe, previews, look sheets, hair check; same pixels (cleared each time, exact size) | qa memory test, C32 hair (pixel check), content checks |

## From the first real-phone sweep reports (#152–#156, 2026-11-20, test builds)
| Change | Affects | Check |
|---|---|---|
| `sellBase()` (c_logic.js): one sale price formula for `sellMult` and Market Rush's fx (bk_events036) | every sale price; Market Rush with the Merchant Path now a true 30% | qa Market Rush (with and without Merchant, ±0.5%; proven) |
| Phone Bait page (waters08.js): an invisible stand-in for "Switch to worms" keeps the Bait in use card one height | phones only | snapQC on a Worms + one bait save (proven) |
| C13 hold (bo_guard04.js): also puts a sideways-scrolling row back so the tapped option stays put; keys match option buttons only | every page with a sideways chip row, every build | snapQC at 667×375 with every water unlocked (proven) |
| Phone top bar fit() (header08.js): last step `.mb-compact` trims chip padding | phones sideways, narrow | __spec at 600 / 580 (proven), 667 / 956 unchanged |
| Tests: Twin Hook measured from a clean start; snapQC keys match option buttons only | tests only | |

## Text standard (C, 2026-11-20, test builds)
| Change | Affects | Check |
|---|---|---|
| `PLAT.touch()` (a3_plat.js; phones: always) and both wordings written at the source; the phone swap list (TOUCH_TXT, its 2 watchers and a renderPanel layer in pages08) and the frame07 bite/card patch deleted | hints, catch card, Fish Log hint, pet hint, transfer text, casting setting, frenzy feat | `__qa` text standard; `__contentQC` rule 6 (every visible line) |
| Catch card sets its bottom line every time (stayed on “dismiss” after an oddity) | every build | |
| Shorter hints, fight cues (d_draw + phone fight08, same lines) and pop-ups; jokes untouched | every build | `__qa` text standard (lengths) |
| Scrap and its tooltip name the Nibbles’ rarity (outdated since C27); weather warning “X in 1 min: …” (phone weather07 parses it) | every build | |
| `__textInv()` (test builds): every kind of player text with lengths; `__qa` keeps every pop-up it causes | tests | |

## Home format pilot: Willow Pond (2026-11-21, test builds; docs/HOME_STANDARD.md)
| Change | Affects | Check |
|---|---|---|
| `src/cv_homefmt.js`: HOMEF (format homes; pilot `pond`), HF geometry, stored picture (`hfPaintCache`, repainted on a choice, size or light step), live light/ripples (`hfDraw`), bank (`hfShore`), supports (`hfPost`), Home page (`renderHomeF`, `hfSections`, `hfFrame`), choices (`hfAct`, saved in `S.dock.el`) | Willow Pond only; every other water keeps the old home system | `__qa` home format test |
| Owner hooks: `v3Platform` (f_v3scene) draws format homes; `drawHome` (d7_v20) skips decorations; `renderHome` and `extraAct5` route to the format; `drawPetScene` (d3_update) ignores dragged pet spots; `dockCopy`/`DOCK_KEYS` (bm_ui04) carry `el`; `applySections` (x_sections) makes the 5 tabs | pond: no decorations, fixed pet spots, 5 tabs | `__qa`, `__spec`, content checks |
| Phone Home page (dock08): format branch (close-up, strip, 5 tabs), shared `mkTog`; crop → `hfFrame`; no dragging. home06 skips its light/hull block on format homes | phones | `__spec` 956×440 |
| PC Home page (br_pc05): format branch (close-up on top, parts underneath, taller view `dk-hfp`); `DK_CROP` → `hfFrame`; no dragging | PC | content checks |
| pages08: `.mb-swrow` display rule no longer overrides the tab engine's hiding (`:not([style*="display: none"])`) | every phone page with colour swatches in tabs | `__spec`; visible-rows check |

## Overnight batch 1 (2026-11-21, test builds): Fight Feel, Squash Pass, Cam's small changes
| What changed | Affects | Checked by |
|---|---|---|
| `src/c2_fightfeel.js` (new, core): Cam's fight (`fightNew`, `ffInit`, `ffStart`/`ffEnd`, `FF` numbers, `hookTries`, `waterDepthM`/`waterDeep`, `fightMsg`, `fightZone`). `fight()` (c_logic) hands over unless the Tester tools switch says Old (`FISH_OLD`, localStorage `dl-fish-old`, test builds only); `hookIt` calls `ffInit` | every fish fight, both HUDs, the fight simulator | QA "Cam's fight feel" (proven: no-reel escape planted), "fight pass", "fights: geared anglers", old-fight tests via `TOLD` |
| Missed bites (c_logic `update`): tries from `hookTries()`; all missed at a hotspot → `endFight('baited')` (bait and streak); elsewhere → line in, streak kept. `breakStreak(why)` puts the reason into the streak message | bites, streaks, bait | QA "Cam's fight feel" |
| Drawing: instant turn for a running fish, jumps away mirrored, dive depth on the shadow (d_draw); dive band on the PC line bar and the phone ring; one shared instruction `fightMsg` | PC + phones | QA fight tests (no picture check) |
| Oddities (`snagFight`): faster reel, sooner and stronger snags in the new fight | oddities, hats | QA "oddities snag" |
| Rod length (b_data GEAR.rod): described by its rare odds in the new fight (casts reach 40 m at the far edge) | Tackle, Stats | content check |
| Hollow Trench: 3,000 m +, uncommon +2.5, rare +3, epic +1 strength | trench fights, Waters card | QA "Cam's fight feel" (depth) |
| Uncharted Waters (cm_waters): end-game names and blurbs hidden until their voyage (getters), then opened for coins (`egCost` via `locCost`), kept in `S.egPaid` (BOOTFIX key); `locPrevOk` | Waters page (PC + phones), unlock action, prestige | QA "batch 5 waters" (rewritten) |
| Bounties badge: one count `bountyReady()` (bq_feat04) used by e_ui's hud; the second writer was removed | Bounties tab, rails | QA "Cam's fix list" (proven: old count planted) |
| Map pictures: kept in IndexedDB (`dl-thumbs`, per build and home), drawn back to back while the Map is open | Waters page | by hand after a restart |
| Nibbles: tier words in scrap messages; plain feeds patch the page (`nibPatch`) | Cooler, Aquarium | QA "Cam's fix list", Nibble test |
| Cooler: Scrap all beside Sell all (au_fix034; PC side panel ui_fhd; phone strip pages08); Rarity sort | Cooler PC + phones | QA "Cam's fix list" |
| Distances and depths: `dStr`, `depthStr` (c_logic), setting `dist` (device key) | fight HUDs, Waters cards, Settings | QA "Cam's fix list" |
| Pets › Customize: color rows always present (greyed when they don't apply) | Pets PC + phones | `__snapQC` pets |
| Driftline Test app (desktop/DriftlineTest.cs): Full screen by message from the game (pc/ui_settings) | PC test app only | director's check |

## Overnight batch 2 (2026-11-21, test builds): PC Reborn
| What changed | Affects | Checked by |
|---|---|---|
| Sections: one shared list in `bm_ui04.js` (Quests, Map, Upgrades, Collection, Stats, Challenges, Customize, Prestige); new tab buttons in `a_head.html` (quests, bait, oddities, prestige; Waters → Map). The phone files' own section edits were removed | every menu, both rails, the PC header | parity check (`__menuMap`), QA "every page in the menus exists" |
| `src/cw_pages08.js` (new, shared): Quests (lessons, Find, Help, goals; words per device through `q8dev`), Prestige, Bait (Switch / Buy bait / Special lures; Tackle shows Gear only), Oddities (two tabs, pictures drawn as they come into view), `liveNow`, one `renderCooler` hook (`SHARED_PAGES`) | PC + phones | QA, `__questsQC`, parity |
| `src/cx_pages.js` (new, shared): the page engine (strip, tabs, one body) and every page's parts (`CFG`), as `PAGES.before/after`; each platform hooks it in (mobile/pages08.js at its old place, pc/pages_pc.js last) and styles `.pg08`; `PAGES_SKIP` (PC: journal, aquarium, home); `PG_COLS` per platform; `__menuMap` | every page | `__pcSpec`, `__spec`, contentQC |
| `src/pc/pages_pc.js` (new): PC frame CSS, PC_UI sizes, Stats left out of the PC sections, Level/Coins links, `__pcSpec` | PC pages | sweep "PC sizes" at 1920, 2560, 1440 |
| Removed PC-only layouts: Fishing/Equipment/Boardwalk header restructure and PC Bait page (br_pc05), two PC Oddities pages (br_pc05, ui_fhd), Events / Tide Pass / Boardwalk / Rods / Pets / Cooler / Feats layouts (br_pc05), Skills+Save boards, Rods pair, Cooler side panel, Stats one screen (ui_fhd), Feats board and reader (bm_ui04), Settings "General" merge (ui_settings); dead styles with them | PC | QA, contentQC PC, parity |
| PC header: sections fill the middle (icon over name, br_pc05 header block); Home and Tasks chips (ui_fhd); goal chip opens its page (bj_polish036); Map label | PC header | header measured at 1920/1440 (no wrap, no cut text) |
| Fight display: the phones' tension ring is the shared `drawFightHUD` (d_draw); mobile/fight08.js deleted | PC + phones | QA fight tests |
| PC picture: Auto draws at 1.5× (pc/ui_display renderDPR) | PC water | `__drawCost` (0.92 ms either way) |
| Shared fixes found on the way: Bounties daily card `display:grid!important` (bm_ui04) beat the page tabs; Quests' live line never showed (liveNow was local to a phone file); Feats headings show the category bonus | PC + phones | QA "page tabs: a part hidden by a page tab never stays on screen" |

## Overnight batch 3, first part (2026-11-21, test builds 0632): Quiet Waters, Florida Keys
| What changed | Affects | Checked by |
|---|---|---|
| Quiet Waters: the weather-changed notice (e_ui hud), the event-live notice and the challenge-started notice (bk_events036), the special-weather-soon notice and its timer (bq_feat04) are gone; mobile/weather07.js (phone notice box) deleted; Settings › Weather pop-ups removed (d2_extra, DEV_KEYS, fresh) | fishing screen, Settings | QA text standard, contentQC |
| Florida Keys (cn_waterart.js): beaches, a bigger bridge with a hump (`keysDeck`), traffic on it (`keysVehicle`: car, van, box truck, semi; lights at night; fade at the ends), speedboats and sport-fishing boats (`keysFastBoat`), a fish school deep in the foreground right, gulls by day only | Keys scene, its Map picture | pictures (tools/shots/keys_*.png), `__drawCost` |
| Amazon (cn_waterart.js `V3SCENES.amazon`, `amzTree`): layered forest with emergent trees, cliff ledges/moss/boulders, falls ending in a foam pool, the island narrowing the channel, roots, lily pads and water lettuce; live: drifting branches, caiman, bullfrog, dragonflies, butterflies, macaws, fireflies; one moment a minute (dolphin 0–3 s in WA_MORE, anaconda 20–32 s, basilisk 40–43.5 s); dart frogs in `fore` | Amazon scene, its Map picture | pictures (tools/shots/amz*), QA "new maps draw through every moment" |
| Stilt deck (cp_plats.js `stilts`): stilts end in the water with ripples (they ran to the bottom of the screen), roof posts with real width | Amazon home | pictures |
| build.ps1: refuses a listed source file that does not exist | every build | proven by a planted missing name |

## Daytime run, batches 3 and 4 finished (2026-11-21, test builds)
- **Living Maps (batch 3):** every water checked against docs/MAP_STANDARD.md by the new `__mapQC` (bn_qa04.js, `MAP_STD`; sweep part Maps on the phone build and PC; proven by switching off the Ember geyser and planting a drawing error). New: Willow Pond's moment (ducklings by day, an owl at night, f_v3scene.js, every 50 s); Saltmarsh Coast's porpoises (f2_areas.js, every 42 s); Ember Springs' geyser (f2_areas.js, every 45 s; the 0.3.3 geyser had been lost, only its comment was left) and ravens; Animal Farm fireflies + barn owl at night, birds by day only, tractor every 55 s; Nile bats at night; Corporate Pond pigeons; a gummy raft at The Buffet; Stonebrook otters every 24 s. Bigger moments: Keys leapers, Buffet meatball, Corporate paper plane, Deep whale tail, Trench eyes. `WX_RAINLOOK` (d_draw.js). Starfall's constellation stroke drawn once into a stored picture (2.2 ms to 1.25 ms a frame on the phone build). `PLAT.detail` (PC 1.5x moving detail).
- **Sharper Tools (batch 4):** sweep time limits stretch by measured device speed (`SPEEDK`); Fresh save part (PC); bug log columns status / introduced_in / fixed_in, checked by build.ps1; SYSTEMS_MAP split from this log.
- **Clean Pages batch 1 (batch 4):** `pageDone(tab,fn)` in cx_pages.js; phone Aquarium (page_aquarium.js, was aquarium07 + parts of pages06 and polish08), Home (page_home.js, was dock08 + home06), Cooler (page_cooler.js, from waters08; pages06's hidden help box deleted), Settings / Save / Rods through `pageDone`. Phone wraps 311 to 300, watchers 17 to 16 (Rods made a new watcher on every redraw). Element fingerprints of the five pages identical before and after at 956×440 and 440×460.

## Test builds 2026.11.22-0501 (batches 4 part 1, 6, 8b parts 20-21, 7 part 1)
| Piece | Defined in | Shows up in |
|---|---|---|
| Real fish families (98 species), `d.fam` so the newer waters' random body leaves them alone, slim long families | `i_fish.js` (`fishDesign`), `cq_traits.js` | every fish picture: water, Fish Log, catch card, aquarium |
| Install welcome once per device in a browser, waits for idle; Settings tile | `cy_install.js`, `d2_extra.js` | first visit in a browser; Settings › Install Driftline |
| Light changes recorded and replayed in slices (`v3rec`, `v3play`, `v3land.job`, PC `J`), finish as last slice | `f_v3scene.js`, `pc/scene_light.js`, `bf_depth036.js` | dawn, dusk, weather on every water |
| Mountain ranges as one shaded shape (no clipped columns) | `f_v3scene.js` (`v3range`) | waters with mountains |
| One owner per water hook for the extra scenery (96 nested wrappers → a list per hook) | `ao_maps033.js` (`m33wrap`) | every water (pixel-identical) |

## Test builds 2026.11.22-0540
| Piece | Defined in | Shows up in |
|---|---|---|
| Install welcome on every visit that is not the installed app (director), starts after 6 s and waits for idle and closed cards | `cy_install.js` | every browser visit |
| Five PC page layers became PC_STEPS run by the PC page engine (wraps 257 → 252) | `pc/br_pc05.js`, `pc/ui_round5.js`, `pc/pages_pc.js` | PC Aquarium, Your home, Rods, Wardrobe (fingerprint-identical) |

## Test builds 2026.11.22-1436 (homes batch)
| Piece | Defined in | Shows up in |
|---|---|---|
| One plain swatch look for every feature (lantern glow removed) | `cv_homefmt.js` (`renderHomeF`), `pc/ui_round5.js` | Your home, phones and PC |
| Phone swatches: real circles sized by one number, 2 rows of 8, tighter gap on small phones | `mobile/page_home.js` | phone Your home |
| PC Your home: style picture cards zoomed on the feature (`dkPreviews`, `dkWith`), the home at a glance | `pc/br_pc05.js` | PC Your home |
| Map wording | `e_ui.js`, `c_logic.js` (`strStandHTML`), `mobile/waters08.js`, `bn_qa04.js` | Map page, phones and PC |
| Laurel on the measured outline (`traitProbe.prof`, `traitTopAt`) | `cq_traits.js` | Mount Olympus fish |
| Last four PC page layers as PC_STEPS (wraps 252 → 248) | `pc/ui_fit.js`, `pc/ui_fishlog.js`, `pc/ui_fhd.js`, `pc/ui_pets_find.js` | PC pages (fingerprint-identical) |

## Test builds 2026.11.22-1447
| Piece | Defined in | Shows up in |
|---|---|---|
| Water costumes on fish removed (director); `__traitQC` and its sweep step removed | `cq_traits.js` (only the newer waters' body variety is left), `bn_qa04.js`, `tools/sweep.html` | every fish picture |

## Test builds 2026.11.22-1509 (Clean Scenes 5)
| Piece | Defined in | Shows up in |
|---|---|---|
| One file per water (scene + every drawn piece in order; shared layers by name) | `src/w_<id>.js` (20), helpers in `ap_weather033.js`, `aq_life033.js`, `as_depth033.js`; `WA_MORE.<id>` for the newer ten | every water (pixel-identical) |
| `?frozen` start for comparing two builds | `build.ps1` (preview head) | test pages only |

## Test builds 2026.11.22-1605
| Piece | Defined in | Shows up in |
|---|---|---|
| Real fish keep their body (tuna, bill, flat, disc, ball by name; one `d.fam` flag skips the random body) | `i_fish.js`, `cq_traits.js` | newer waters' fish |
| Deeper teal button top `#197a76` (white text 5.1 : 1) | 7 UI files | main buttons, phones and PC |
| PC style cards cached (`DK_PV`), one stored picture per style, home-area diff | `pc/br_pc05.js` | PC Your home |
| Old-fight jump test checks the rule, not the first event | `bn_qa04.js` | test builds |

## Map redo batch (2026-11-22 evening, test builds)
Every water redone from the director's map-by-map notes and Claude's own review (PLAN › "Director's map-by-map review", "Claude's own review"); rollback tag `rollback/before-map-redo`.
- Shared: PC home preview drawn every frame (no after-image); resting rod under covers (`o.low`, d_draw); supports with caps, wet band, weed and bracing (`hfBraces`); lantern glass shows its colour; steady preview zoom (`hfFrame`); canvas reset in `v3prep`; weather sky behind clouds (`skyBack` hook), stars skip clouds, smooth aurora on high graphics, rainbow reflection mirrored like the land; softer rain mist band; snow instead of rain at Frostbite (`WX_SNOW`); hulls by material (jon, cruiser, steel); rock jetties rock-coloured.
- Scenery: Willow Pond forest ridge, deer on the bank, `pondWake`, new frog; Stonebrook arches, downstream drift, farmland; Cherry Blossom giants (`blossomGiant`), Fuji backdrop, second pagoda, torii; Saltmarsh terraces, harbour, beach huts; Frostbite faceted peaks; Rockies slab peaks, larches, rooted pine; Farm, Buffet, Corporate, Nile, Circuit, Olympus, Coral Shallows, Keys, Shelf, Amazon, Trench, Ember details (see the commits "Map redo (part 1-7)").
- Homes: new cover kinds (pergola, willow arbor, timber frame, wisteria, sail awning, log porch, tarp, canvas fly, palapa, scallop, shade sail, maloca, copper hood, pylon, crescent gate, planet), new features (Stonebrook mooring, Frostbite gear and ice shelf), new lights (davit lantern, harbour lamp, navigation buoy, wall bracket, pot-belly stove).
- Test tools: `__hfSheet(id)`, `__qcSheet(ids,name)`, `__cropShot`, `__mkSheet`.

## Rockies round 3 and Cam's fight asks (2026-11-23, test builds 0034 and the next)
- Rockies round 3 (test builds 0034): see docs/reviews/rockies.md › Round 3 (strata `rkStrata`, lake floor `rkLakebed`, `rkSpruce`, `rkDams`, otter corner `rkOtterNook`, canoeist home at night, green far bank; cabin Door/Windows split, `palS`/`hfPal`, seats `seatPal`, sod roof, chimneys, new seats `muskoka`/`stumpblanket`/`logrocker`, `seatX` as a function). Tools: `__timeSheet`, `__hfAll` colours per style.
- Cam's fight asks (c2_fightfeel.js, n_play.js, c_logic.js): Middle is the feel for every page but test pages; Feel lab knobs `tx` (temper curve), `runs` (darting and long runs), `groove`; temper adds move tension; dart chains and long-run rhythm pulls; groove +15% between 50-80% tension; big-catch landing; predator runs `EAT_RUN_M` 25-45 m, `EAT_RUN_MAX` 50 (test updated); middle `sw` .6.

## Test build 2026.11.24-0140: Cam's notes, round 5
| Piece | Defined in | Shows up in |
|---|---|---|
| `FF.TIRED_STRONG` (tired fish past 1.5x the tackle reel in (ratio/1.5)^2 slower; their tired clock is not slowed) | `c2_fightfeel.js` | every fight |
| `G.noCastT` (1 s no-cast after Fish Frenzy) | set in `d2_extra.js`, read by `startCharge` and the idle tap in `c_logic.js` | casting |
| `streakXP(n)` (2.5% a catch, same cap) | `c_logic.js` | catch XP, the streak line on the water (`d_draw.js`) and the PC header (`pc/ui_header.js`) |
| Voyage level reset (`lvl:1, xp:0, perks:{}`), `S.stats.bestLvl` | `e_ui.js` retireok | skills (points from feats and the Fish Log stay), `spec()` works only at or above its fork's level (`d5_v16.js`) |
| `bv(id)`, Boon values, Old Habits (`habits`), Deep Cooler as a share | `ch_voyage.js` | Prestige › Boons, bonuses, cooler size (`voyApplyCooler`) |
| Relics Quick Study (`headstart`, in `xpNeed`), Bounty Ledger (`seasoned`, bounty claim), Almanac (+5 in `ptsTotal`), Sweet Tooth (`nibOdds`), Feast Bowl (`nibFeed`), Dusk Lantern (`biteSpeed`) | `d5_v16.js`, `ch_voyage.js`, `c_logic.js`, `ce_nibbles.js`, `e_ui.js` | Prestige › Pearl relics |
| Rod presets step, now shared | `cx_pages.js` (`pageDone('rods')`) | Rods › Your rods on every build |
| Crates claim-only; a crate per feat; bounty bonuses `nib` and `crate` | `d2_extra.js`, `t_board.js`, `c_logic.js` checkFeats, `bs_rules05.js` | Boardwalk › Mystery crates, feats, bounties |
| `NIB_AMTS`, `nibAmt()`, `S.nibAmt`, multi-feed `nibFeed`, `nibStripHTML` | `ce_nibbles.js` (strip placed by `cx_pages.js`) | Aquarium |
| `sortBar`, `tankSort`, `TANK_SORTS`, `tankListOrder` | `e_ui.js` | Cooler and Aquarium lists |
| Inspect card (`inspectBtn`, `inspectOpen`, `inspectClose`) | `cz_inspect.js` | Cooler and Aquarium rows |
| Fish picture glow as an oval; `sparkles(..., box)` | `d_draw.js` fishCanvas | every still fish picture |
| Music: record crackle removed, seamless brown noise, `nz` and `mv` fade-ins | `d2_extra.js` | all music and ambience |
| Learn lessons and Help answers | `cw_pages08.js` | Quests › Learn and Help |

## Foundation (2026-11-26, test builds 1341 to the F4 build; nothing changes on screen unless noted)
| What | Where | Affects |
|---|---|---|
| Fast publish: the committed folder goes onto its Pages branch as one commit | `tools/push_folder.ps1`, `publish*.ps1` | every publish (8 minutes became 11 seconds) |
| A new save starts with `docks:{}` | `c_logic.js` fresh() | the save round-trip test on a brand-new save |
| Three test saves in git, made by `__mkSave` | `tools/saves/`, `bn_qa04.js` | every one-command check |
| One-command sweep in an invisible browser; `?save=<name>` on the sweep page; no full screen, no controller, nothing stored but the save for the game under test | `tools/sweep_all.ps1`, `tools/headless.ps1`, `tools/sweep.html` | all checks |
| Baseline fingerprints (`__baseline`, software drawing, pinned clock and random numbers) | `tools/baseline.ps1`, `tools/baseline.html`, `tools/baseline/`, `bn_qa04.js` | proving a change altered nothing on screen |
| Item names are not instructions for the device-words rule | `bn_qa04.js` textBad | `__contentQC`, `__qa` text tests |
| Feature switches; controllers off (visible: a connected controller does nothing) | `b_data.js` FEATURE, `k_controls.js` | controller input, the "Controller connected" pop-up |
| Garbled characters repaired; encoding gate in the build (visible: Learn and Help texts read correctly again) | `tools/mojibake.ps1`, `build.ps1`, `cw_pages08.js`, `CLAUDE.md` | Quests, Learn and Help on the test builds; every build |
| CLAUDE.md shortened; routines as skills; README rewritten | `CLAUDE.md`, `.claude/skills/`, `docs/HISTORY.md`, `README.md` | how every session works |
| F2: the `live` branch (what players have); live published from it; a test publish cannot change a live file (no build, nothing published) | `tools/push_live.ps1`, `tools/live_take_main.ps1`, `tools/push_folder.ps1`, `publish.ps1`, the live-and-hotfix and publish-test skills | every hotfix, every release, every PC test publish |

## Foundation F5 (2026-11-26, test builds; nothing changes on screen)
| What | Where | Affects |
|---|---|---|
| The 0.5 list: 89 lines in 8 groups, everything the test build has that live does not, with keep / switch off / remove boxes; the same as one message for Cam | `docs/reviews/0.5_list.md`, `docs/reviews/0.5_list_for_Cam.txt` | the director's and Cam's decisions for 0.5 |
| `FEATURE.fightFeel` (on): off = every `fishNew()` caller takes the earlier fight | `b_data.js`, `c2_fightfeel.js` (`fishNew`) | every fight, both fight displays, the rod length line, Rest mode, Stats |
| `FEATURE.inspect` (on): off = `inspectBtn` returns nothing | `b_data.js`, `cz_inspect.js` | Cooler and Aquarium rows |
| `FEATURE.boardwalkExtras` (on): off = the games page without the Gamble and Treasure chests cards, no coin jackpots | `b_data.js`, `ci_boardwalk.js` (the `bwGamesHTML` and `addTickets` wrappers) | Boardwalk › Games; `S.gstats.gambles` stays in the save |
| `FEATURE.installWelcome` (on): off = the install card never opens by itself (Settings › Install Driftline still shows it) | `b_data.js`, `cy_install.js` (`installWelcome`) | browser visits |
| Tests follow the switches: Cam's two fight tests, the Inspect line, the Boardwalk test (cards and jackpot) | `bn_qa04.js` | `__qa` with a switch off |

**Off-runs** (each switch off once, `tools/sweep_all.ps1 -Only gate,boot,qa,content`, 22 checks on each of the three saves; the game started clean every time):
- `fightFeel` off: first run failed only the two tests of Cam's fight (they forced the new fight on); after they followed the switch, see the result line below.
- `inspect` off: 0 failed on new, mid and heavy.
- `boardwalkExtras` off: first run failed only the jackpot line of the Boardwalk test; after it followed the switch, see the result line below.
- `installWelcome` off: 0 failed on new, mid and heavy.
- Second runs with the tests following the switch: `fightFeel` off 0 failed on all three saves (build 2057); `boardwalkExtras` off 0 failed on all three (build 2111; the held Gamble picture item is absent with it, 4 held instead of 8 on mid and heavy).

**Everything on (build 2026.11.26-2126, the committed build):** `tools/baseline.ps1 -Check` passes: new 424, mid 430, heavy 421 fingerprints match the agreed set (one wobble on new in the first run, matched in the second); `tools/sweep_all.ps1` passes on all three saves, 56 checks each, 0 failed (held as before: the Gamble picture, feat pop-ups 1 to 4 letters over, Market Rush 29.4% on the end-game save; 44 minutes).

## Foundation F6 slice 1: one loader, one saver (2026-11-26, test builds; nothing changes on screen or in any save)
Rollback tag `rollback/before-f6-1`. Before: `migrate` (loading and checking a save) was replaced 13 times by later files, each stacking its part on the one before (11 shared, 2 phone); `save` 3 times (1 shared, 2 phone). After: one `function migrate` and one `function save` in `c_logic.js`; every former layer is a step inside, in the same order, its code still in its owner's file.

| Was a layer in | What it does | Now |
|---|---|---|
| `ah_fabric.js` | old shirt designs refunded once | step `fabricMigrate(m)` |
| `ax_trophy035.js` | the Trophy vault is a list | one line in `migrate` |
| `bl_hunts04.js` | hunts cleaned | step `cleanHunts(m)` (with its fallback) |
| `bm_ui04.js` | unknown rods, more perk ranks than points, old home choices | steps `rodsClean`, `perksClean`, new `docksClean` |
| `bz_rods06.js` | rod presets cleaned; on save, the preset in use follows the rod held | step `rpClean(m)`; `save()` calls `rpSync()` once `rpLive` is on (set where the layer used to start) |
| `cg_paths.js` | Paths and their fish counts | step `pathsClean(m)` |
| `ch_voyage.js` | old pearls, the pearl shop, Boons | step `voyClean(m, raw)` |
| `cj_tidepass.js` (two layers) | Tide Pass exclusives owned; the ones an old save is already past | steps `passOwnedClean(m, raw)`, `passCatchUp(m, raw)` |
| `cl_faces.js` | face and eye shape | step `facesClean(m, raw)` |
| `cn_waterart.js` | end-game waters open for enough voyages | step `egOpenAdd(m)` |
| `mobile/settings08.js` (two on load, two on save) | this phone's own settings and newest notes seen | `deviceLoad` / `deviceSave`: one phone step at the end of `migrate()` and one at the start of `save()`, set by that file (PC has none) |

Left as they are, on purpose: the first read of the save in `c_logic.js` runs only the core checks (`migrate(o, true)`: the later files' lists do not exist yet) and `ck_bootfix.js` still runs the whole function afterwards and copies its keys; each owner file still runs its own step on `S` when it loads; the `save=function(){}` stand-ins in the tests (`bn_qa04.js`), which switch saving off during a test and put it back.

**Numbers:** wrap layers PC 242 to 230, Android and iPhone 272 to 256 (`tools/redundancy_baseline.json`); hides, timers and watchers unchanged; unused functions 0.

**New tool:** `tools/saveprobe.ps1` with `tools/saveprobe.html` and the hook `__saveProbe` (`bn_qa04.js`): what loading and saving make of a save, as text, before and after a change. 588 texts (3 builds, 7 start-up situations, 13 save texts each, loaded and written) identical character for character; proven by planting a removed load step (378 texts failed) and a removed save step (21 failed).

**Proof (build 2026.11.26-2236, the committed build):** `tools/saveprobe.ps1 -Check` 588 texts identical; `tools/baseline.ps1 -Check` passes: new 424, mid 430, heavy 421 fingerprints match the agreed set, no wobble; `tools/sweep_all.ps1` passes on all three saves, 56 checks each, 0 failed (held as before: the Gamble picture, feat pop-ups 1 to 4 letters over, Market Rush 29.4% on the end-game save; 44 minutes). `/simplify` (four reviewers) and one `/code-review` run before the final build: the probe page refuses to run off the local server, `migrate` cuts short only for exactly `true`.

**Found and left alone (behaviour kept identical):** a save whose `owned` part has no `hats` list cannot be loaded (qc 259); the start-up save skips the old-home-choices clean-up (qc 260, harmless).

## Foundation F6 slice 2: one reporter for errors that were passed over (2026-11-27, test builds 2026.11.27-0043; nothing changes on screen or in any save)
Rollback tag `rollback/before-f6-2`. Before: 413 places in `src/` caught an error and did nothing with it (`catch(e){}`), plus 10 promise versions (`.catch(()=>{})`); a real fault behind one of them left no trace. After: one function, `oops(where, e)` at the top of `a3_plat.js`.

| Kind (sorted by a text rule, so the numbers are rough) | How many | Now |
|---|---|---|
| a best-effort extra after the real work (tidying a page after it is drawn, a sound, a scroll) | 210 | reports |
| something a device may not have (storage, sound, full screen, vibration, animation) | 116 | reports |
| inside the test file `bn_qa04.js` | 41 | reports, labels start with `qa:` |
| a drawing step that must not stop the frame | 30 | reports |
| near saving or stored data | 16 | reports |
| promise versions | 10 | 1 reports (the transfer's "done" message); 9 quiet, see below |

**The reporter.** `oops('file:what', e)` keeps a list in memory: at most 60 places, a count per place, the first 3 different messages (read only during the first 20 repeats, so an error that repeats every frame costs one count). It never throws, shows nothing, stores nothing and sends nothing. It is a function declaration that keeps its list on itself, so any file can call it while the page is still loading. The release build runs the same code (so live and test do not differ), but no screen reads the list there.

**Where it is read.** Test builds: Stats, Tester tools shows a box "Errors the game passed over" once the list is not empty (a clean session looks as before). Checks: the hook `__errs` and the sweep's new last part, Passed-over errors, which collects the list from every game copy just before it is closed and fails the run on any line that is not held.

**Left quiet on purpose (12 places, each `/* quiet: reason */`):** four full-screen requests and the turn lock that a browser may refuse (the sweep itself refuses full screen on every tap, so these would be noise in every run); the reporter's own guard; two test probes found by the first run (the Quests check tries every target as a list, the safe-area test hook reads style sheets from other addresses); a cancelled animation in the test file (two places); two in the page shell, outside the game's script, where the reporter cannot be reached. The build counts the ones inside each game build (PC 3, phones 8; the test file and the page shell are outside that count).

**The build check.** `build.ps1` refuses a catch whose body is empty or only a comment, and an empty promise catch (proven by planting six kinds). The marked quiet ones are counted per build beside the redundancy numbers and may only go down.

**What it surfaced.** The first partial run recorded two places, both test probes (now quiet). The full sweep on the new, mid-game and end-game saves recorded nothing: 57 checks, 0 failed on each. A planted error was listed for all three builds.

**Proof.** `tools/saveprobe.ps1`: 588 save texts identical. `tools/baseline.ps1 -Check`: identical on the build before the tester note was written (424 / 430 / 421); with the note, one page differs, PC Settings, Patch notes, which shows the note; the agreed set was made again from this build for that reason. Redundancy: wraps 230 / 256, hides 63 / 82, timers 29 / 30, watchers 13 / 14, unchanged. Draw cost on Willow Pond, end-game save, phone build at 956 by 440 in the hidden pane: about 1 ms a frame before and after, and the reporter was not called once in 440 frames.

**Also changed:** three save-loading fallbacks now report before they fall back (hunts, rod presets, a save that cannot be read). **Not done, on purpose:** about 50 more catches that fall back to a default value (qc 261): each needs a look at whether the fallback is an expected probe or a hidden fault. The tools pages' own catches (`tools/*.html`) are not game code and were left.

## Foundation F6 slice 3: button presses as one table, page drawing as one list of steps (2026-11-27, build 2026.11.27-0142; nothing changes on screen or in any save)
Rollback tag `rollback/before-f6-3`. Wrap layers: PC 230 to 189, phones 256 to 206.

**Button presses.** Before: a press that `e_ui.js` did not know fell through `extraAct`, which asked `extraAct2`, `extraAct3` ... `extraAct7` in turn; 17 files had wrapped `extraAct2` or `extraAct7` again to add their own actions (18 wrap layers on each build), so one press was handed from function to function until one knew it. After: one table. A file adds its actions with `actOn('name other', fn)` (`d2_extra.js`); a press runs the one function for its name (`actRun`). The answers are the same (`'render'`, `'skip'`, `undefined`), and `extraAct` keeps its own list for the oldest actions. 23 files register 85 action names. A name added twice stops the page while it loads.

| Clash found (two handlers knew one action) | Who answered before | Now |
|---|---|---|
| `hilostart`, `hilo`, `hilocash`, `duckpick` | the newer handler in `bq_feat04.js` (tickets instead of coins), every time | that one handler; the four older cases in `d3_update.js` could never run and are deleted, with `newHilo`, which only they used |
| `tackleview` | `u_tackle.js`'s handler in the `extraAct2` group, every time | that one handler; a line in the `extraAct7` group that folded the bait groups again on "tackleview bait" never ran (qc 262) and is deleted |

**Page drawing.** Before: `renderPanel` was wrapped by 23 layers on PC and 32 on phones, each doing something before or after the draw, four of them drawing a page themselves. After: one `renderPanel` (`e_ui.js`); each former layer is a step, `panelStep({before(){ }, after(t){ }})`, added in the same place in the same file, so the order is the order the files load, as before. Every `before` runs from the last added to the first, then the draw, then every `after` from the first to the last; a `before` that drew the page itself (Stats, Events, Trophy room, Overview) answers `'drawn'` and the steps added before it are skipped, exactly as its wrapper skipped them. The pair-dog step keeps its "put it back even if the draw fails" part as `always`.

**Proof.** 588 save texts identical (the "before" record was made again from build 0043 the same night: the old record was a day old and the daily tasks carry the date); baseline 424 / 430 / 421 fingerprints unchanged; full sweep 57 checks and 0 failed on new, mid and heavy; Passed-over errors empty. The test file's direct calls (`extraAct7(b)`) now call `actRun(b)`; its stand-ins for `renderPanel` work unchanged.

## Foundation F6 slice 4: force-hide rules (2026-11-27, build 2026.11.27-0228; nothing changes on screen or in any save)
Rollback tag `rollback/before-f6-4`. Force-hide rules (`display:none!important`): PC 63 to 52, phones 82 to 75. Timers on PC 29 to 28.

Every rule was read from the built pages themselves (the browser's own list of style rules, with their screen-size conditions) and switched off one at a time on every menu page and on the water, to see which ones hide something there.

| Removed | Where | Why it was safe |
|---|---|---|
| the menu's title line `.mo-title`: the element, the code that wrote its text on every page change, and its three rules | `bm_ui04.js` | built and filled, never shown on any screen size |
| the PC header's coin readout `.pch-coin`: the element, its timer (every 0.4 s) and its two rules | `pc/ui_header_row.js`, `pc/ui_header.js` | built and updated, hidden whenever the header shows; coins are read from the stats row |
| `#menuov #panel > h2.dl-dup` | `bm_ui04.js` | the rule below it hides the same headings and more |
| the second `.st-log` rule for short sideways screens under 800 px | `bm_ui04.js` | same screens, same element, twice |
| `#buffchip, .hudbtns` on short sideways screens | `bm_ui04.js` | a later rule for the same screens hides both (`#buffchip` is the `.st-buff` chip) |
| section names with the dock collapsed, short sideways screens | `bm_ui04.js` | the rule for all short sideways screens already hides them |
| header labels under 1320 px, stat labels and the gear's dot under 1000 px | `pc/ui_header.js`, `pc/ui_header_narrow.js` | the same rules exist for everything under 1580 px |
| `display:none!important` beside `content:none!important` on four `::before` / `::after` rules | `pc/ui_fhd.js`, `mobile/header08.js`, `mobile/polish08.js` | `content:none` already removes the piece; the rules stay |

**Measured.** Besides the baseline (every menu page): every visible element on the whole screen (tag, text, box) on the water, on five menu pages and on the Overview, before and after, at PC 1920×1080, 1300×800, 900×700, 900×500, 780×500 and 760×700, phone 956×440, 700×375, 440×460 and 375×812, and with the dock collapsed: identical. One removal failed this test and was put back: `.hud > #goalchip` for phones looked like a copy of a wider rule, but in the narrow window layout a stronger rule shows the chip again and only this one hides it.

**What stays, and why (52 on PC, 75 on phones).** Almost all of them hide by state or by screen size, which is what a style rule is for: the fishing view against the menu (`dl-fish`, `menu-open`, `side-off`), a live challenge, the collapsed dock, short or narrow screens, an element's own `hidden` mark where a stronger layout rule would otherwise show it, one page's note or heading that the phone layout shows in its tab bar instead. The hidden tab buttons in `#tabs` are the game's list of pages. Left although the thing is built and then hidden, because the builder is shared and the hiding is one platform's: page headings and notes on phones (the PC shows them), the bait chip `.st-bait` (hidden on PC; on phones only proven hidden sideways), the goal chip and its `#mbgoal` copy on phones, the goal's sub-line `.gl-s`, the time-of-day and weather chips in the old top bar. Each of those needs a builder that knows the platform or a design decision, so they are follow-ups, not part of this slice.

**Proof.** 588 save texts identical; baseline 424 / 430 / 421 unchanged; full sweep 57 checks and 0 failed on three saves; Passed-over errors empty.

## Foundation F6 slice 5: the catches that fell back to a default value (2026-11-27, build 2026.11.27-0313; nothing changes on screen or in any save; closes qc 261)
Rollback tag `rollback/before-f6-5`. Slice 2 covered the catches that did nothing. 46 more caught an error and carried on with a stand-in value (`return ''`, `return null`, `return 0`, `continue`, a fallback drawing), which hid the error just as well. Each now calls `oops('file:what', e)` first and then falls back exactly as before: 37 in shared files, 7 in phone files, 2 in PC files (weather and goal texts, backup and device-setting reads, the hat and pet-tint drawing fallbacks, the sound set-up, the QR code, the tester tools).

Left as they were, because they already tell someone: the three that show the player a message (two "couldn't reach the internet" lines of the transfer, the "copy this link" prompt), the ones that show a toast, and the about 35 that write to the browser console.

**The build check, widened.** `build.ps1` (NO SILENT CATCH) now reads every catch in the game's files, also the promise form with a function in it: one that neither calls `oops`, nor carries the quiet mark, nor tells someone itself (toast, transfer status, prompt, console) stops the build. Proven by planting five (a returned default, an assigned default, a `continue`, two promise forms): all five refused, then removed. The test file is left out (its catches are test logic). The quiet count did not change (PC 3, phones 8).

**Proof.** 588 save texts identical; baseline 424 / 430 / 421 unchanged (the new save's first run wobbled and matched on the second and on two more runs); full sweep 57 checks and 0 failed on three saves; Passed-over errors empty, so none of the 46 fires in normal play or in the checks.

## Foundation F6 slice 6: nine more wrap families folded into their originals (2026-11-27, test builds 2026.11.27-0405; nothing changes on screen or in any save)
Rollback tag `rollback/before-f6-6`. Wrap layers: PC 189 to 154, phones 206 to 169. Since F6 began: PC 242 to 154 (36% fewer), phones 272 to 169 (38% fewer); the aim was about a third.

**One mechanism.** `stepOn('name', step)` in `a3_plat.js` (beside `oops`): a later file adds a step to a core function instead of wrapping it, and the function runs its own steps in the order the files load. Two kinds. Around the function: `{before(){ }, after(t){ }}`, run by `stepsRun` (every "before" from the last added to the first, the function, every "after" from the first to the last; `'drawn'` and `always` as in slice 3). After the function, on its value: `(value, ...args) => new value`, run by `thenRun`. `renderPanel`'s steps from slice 3 use the same runner now (`panelStep(s)` is `stepOn('renderPanel', s)`).

| Function | Layers folded | Its steps now (in order) |
|---|---|---|
| `bonus` (`c_logic.js`) | 5 | relics and voyages, timed events, feat categories, paths, boons and relic bonuses |
| `aqBuffsOf` (`n_play.js`) | 4 | weight, decorations, tiny hybrids, Nibbles and feeding |
| `aqFishBase` (`n_play.js`) | 3 | decorations, Nibbles and feeding, paths |
| `catchW` (`c_logic.js`) | 3 | hunts, favourite and hated foods, paths |
| `rollFish` (`n_play.js`) | 3 | paths, the Heavy boon, end-game waters |
| `landFish` (`c_logic.js`) | 4 | challenges, hunts, path ranks, Catch Surge and Second Hook |
| `showCard` (`e_ui.js`) | 7 | quick Sell and To aquarium buttons, the aquarium line, the shine, the open-card mark, the tiny-hybrid badge, the rarity effects, the hybrid numbers |
| `menuTidy2` (`bm_ui04.js`) | 3 shared, 2 phone | daily tasks side by side, path and rod marks, centring the chosen chip; on phones the Fish Log's two touches |
| `renderCooler` (`e_ui.js`) | 3 | the sell filters, the tank lines, the shared pages (Quests, Bait and the others draw in its place) |

**One thing needed care.** The events file had kept the bonus as it stood before its own layer and uses it for Market Rush's base; folded, that is `bonus(k, upto)`: the bonus with only the first so many steps.

**The clean-up and the review** (`/simplify`, `/code-review`) over the whole night's change found no fault in behaviour. Applied: four leftover brace pairs in action handlers from slice 3, three comments that still spoke of wrapping `renderPanel`, the limits of the step runner written beside it. Noted, not changed: the test-only hook `__bal` now hands out the full `rollFish`, `aqBuffsOf` and `bonus` (it used to hold the copies from the moment its file loaded; nothing reads them, qc 263); the build's catch check finds a catch's text by counting brackets; `PC_STEPS` and `PAGES.before/after` are older lists around the same draw that could become page steps one day.

**Frame cost** (`__drawCost`, the Rockies, 60 frames six times, twice per build): PC 1920×1080 medians 2.7 and 3.6 ms before, 3.3 and 3.1 ms after; phone 956×440 1.5 and 1.3 ms before, 1.1 and 1.3 ms after. The spread between two runs of the same build is larger than any difference, and none of the folded functions is called while a frame is drawn.

**What is left (154 on PC, 169 on phones) and why.** Not folded tonight, each needs its own look: the drawing families (`drawHat` 5, `drawFace` 4, `drawJunkZ` 4, `drawOutfit3` 3, `v3Thumb` 3, `draw` 2 and the angler parts), which run every frame and replace each other's pictures rather than add to them; `stageHOverride` (6), where each layer answers first or passes on and one phone file replaces the original; `setTab` (3), where a layer changes the value handed on; `nextGoal` (3), where two files use a half-wrapped copy on purpose; the page drawers (`renderJournal` 7, `renderSettings` 6, `renderStyle` 4 on PC), where most layers are one platform's own version, which the rules allow; and about 60 functions with one or two layers.

**Proof (the final build of the night, 2026.11.27-0405).** 588 save texts identical; baseline unchanged before the tester note was added, then identical except the PC Patch notes page, which shows the note (the agreed set was made again for that one page); full sweep 57 checks and 0 failed on new, mid and heavy; Passed-over errors empty. No edit after the sweep.

## qc 259 fixed (2026-11-27, build 2026.11.27-0752, tag `rollback/before-qc259`)
Director: "Yes, fix 259". `migrate()` in `c_logic.js`: the hats list is built from the save's own list or, when the save has none, from the starter hats (it read `d.owned.hats` after the save's own `owned` had replaced the fresh one, so a save without the list stopped the load). Proof: `tools/saveprobe.ps1`: 567 texts identical, the 21 loads of the tiny old save now give a save instead of an error (and its 21 written texts are new); gate, boot, QA and content 0 failed; baseline identical except the PC Patch notes page with the new note (agreed set made again).

## Bounties, the one thing to chase (2026-11-27, tag `rollback/before-bounties`)
Director and Cam: "Cam and I didn't like weekly and daily quests, and want to polish/expand on the bounty system instead"; "Just scales and nibble crates"; "Definitely the relic choice"; "Open straight away"; "Sounds good build this out". The first new work after the Foundation.

| Piece | Defined in | Shows up in |
|---|---|---|
| Rewards: `BOUNTY_SC` (3 / 8 Scales), `NIB_CRATE` (small 6, big 10 with an Epic or better; the odds per tier), `BOUNTY_PASS` (40 Tide Pass XP a claim), `bountyHard`, `bountyPay`, `bountyBoth` (the Bounty Ledger relic), `bountyPayText`, `bountyClaimBtns`, `nibCrateRoll`, `bountyGive`, `bountyShow` (the card `#nibcrate`, or a toast for Scales alone) | `bs_rules05.js` | the Bounties page and the `claim` action (`e_ui.js`), the dashboard's bounty box (`bm_ui04.js`), Claim all (`d3_update.js`, passes the pick on) |
| A new bounty kind, `kinds` ("Variety hunt": several different fish of one water; counted in `got`) | `makeBounty2`, `bountyText`, `checkBounties2` (`d5_v16.js`); `bDone` (`e_ui.js`); kept by `migrate()` (`c_logic.js`) | the Bounties page, the dashboard box |
| The Nibble row as an inventory (all six tiers, zeros dimmed; shown with an empty tank once you hold Nibbles); Feed buttons say how many are left | `nibStripHTML`, `nibFeedBtn` (`ce_nibbles.js`); `pageDone('aquarium')` (`cx_pages.js`) | the Aquarium |
| The header box (PC) and top-bar chip (phones) "Tasks" are "Bounties": ready to claim, else how many wait at this water | `pc/ui_fhd.js`, `mobile/header08.js` | PC header, phone top bar |

**Removed:** daily tasks (`makeTasks`, `ensureDaily`, `taskHave`, `taskProgress` and its 11 calls, `dailyHTML`, the actions `taskclaim`, `taskclaimall`, `taskbonus`), weekly quests (the whole first part of `bq_feat04.js`, the actions `wqclaim`, `wqbonus`), the random bounty bonus (`bountyBx` and its three hooks: bait, lures, Tide Pass XP, Mystery Crates), coins from bounties, the Bounties page tabs, the Learn entry for tasks, the daily card's styling. `S.daily`, `S.weekly` and a bounty's old `x` stay in a save unread. The daily gift (`dailyLogin`) stays. The feats `tasks10` and `tasks100` count claimed bounties on the same counter (`S.gstats.tasks`).

**Numbers:** wrap layers PC 154 to 151, phones 169 to 166; force-hide rules on phones 75 to 72.

**Side effects to know (for the director and Cam):** Mystery Crates now come only from feats, the Tide Pass, the daily gift and legendary or mythic catches; the swap price of a bounty is still coins (10% of its old coin value, which is no longer shown); a bounty pays a flat 40 Tide Pass XP where the old bonus paid 120 to 300 on about one bounty in six.

## Bounties, first feedback (2026-11-27, build 2026.11.27-1125)
Director, from the iPhone: "Mobile doesn't show bounties on the top header ... and some of these bounties don't equal the same rewards for effort".
- **The reward follows the effort** (`bs_rules05.js`): `bountyEffort(b)` scores a bounty (a fish counts 1, 1.5, 3, 5, 8, 12 by rarity, times 1.25 for a day-only or night-only fish, times the number wanted; a size bounty counts double; a style hunt 1.2 a fish, a variety hunt 1.5 a kind, a trophy 8, a shiny or a legend 12). `bountyPay(b)`: Scales = 1 + effort (2 to 12), Nibbles = 3 + 0.7 x effort (4 to 10), a big crate (better odds, an Epic or better) from an effort of 8. `BOUNTY_SC` and the fixed crate sizes are gone; `nibCrateRoll(size, n)`. The tile says "6 Scales or a crate of 6 Nibbles"; the buttons "6 Scales" and "6 Nibbles". Every weight is a Feel call.
- **Phone top bar** (`mobile/header08.js` `fit`): when the bar is short of room the event chip shortens, then steps aside, and only then Bounties (it used to go first, so it vanished whenever an event ran). At 667 wide both still step aside: there is no room for either.

## Bounties, the director's page layout (2026-11-27, build 2026.11.27-1252, tag `rollback/before-bounty-layout`)
Director, with a mockup: "What do you think of this layout"; then "the reward chips themselves becoming the buttons on a finished bounty. Also, factor in pc's size right now because it looks so small on pc, 3 bounties per water is fine".
- `renderBounties` (`e_ui.js`) rewritten: title band (`.bq-head`), water picker (`bPick`, action `bpick`; `bloc` closes it), ready count, tiles (`.tile.bq`) from `bountyParts(b)` (what, where, have / wanted for every kind). The 20 water buttons, the intro paragraph, the fish picture and the kind label on a tile are gone; "Legendary bounty" stays.
- The page engine (`cx_pages.js`) leaves the summary strip out for a page with no cells (`pg08-nobar`); Bounties has none now.
- `newBounty(L)` (`e_ui.js`): a board never gets a bounty it already shows (same kind, fish and style); used by `fillBounties` and Swap.
- `bountySwapCost(b)` (`bs_rules05.js`): the water's `loot` x effort x 0.5, at least 5 coins, in place of a tenth of the old coin reward. Feel call.
- Styles: shared in `bs_rules05.js` (phone sizes), PC sizes in `pc/pages_pc.js`.

## Bounties, cards that fit a phone screen (2026-11-27, build 2026.11.27-1405)
Director, from the iPhone: "On mobile I want all the bounties to fit on this screen, right now the cards are too large". On the real phone the notch margins left the page 690 wide, so the grid fell to two columns and the third bounty sat below the screen (my pictures had no margins and showed three).
- Shared sizes (`bs_rules05.js`, the phone sizes; PC keeps its own): three columns down to 165 px a card, smaller title band (46 px), picker (38 px), card padding, title (14 px), chips (28 px) and Swap (30 px).
- A card's title no longer repeats the water (`bountyParts`, `e_ui.js`): "Catch 6 divers", not "Catch 6 divers at Maplewood Hollow". "big crate" moved from the Nibbles chip to the label ("Rewards, big crate").
- A screen under 400 px high leaves the title band out and tightens the cards.
- Pictures are now taken with notch margins (62 px each side, 21 px below), the width a real iPhone gives the game.

## Bounties, choosing a water is its own layer (2026-11-27, build 2026.11.27-1833, tag `rollback/before-water-layer`)
Director, from the iPhone: the picker's arrow sat on the water's name; the open list needed scrolling and pushed the bounties down ("I almost want the map select to be its own seperate ui layer"). Agreed design, built as agreed.
- The water button (`.bq-pick`): the name keeps its own room (it can no longer be overlapped), the arrow is gone, a teal "Change" mark says the button opens something.
- `renderBounties` (`e_ui.js`): while `bPick` is on it draws only the layer (`.bq-layer`: a teal "Back to bounties" button at the top left (first a "Close" at the top right, which the director did not see: "I dont see an option to go back"), "Choose a water", the ready count, one `.bq-w` button per open water) and returns; the page and its bounties are not built behind it. `bloc` and `bpick` close it as before; entering the Bounties page closes it too (`au_fix034.js`).
- `bountyLayerFit` (`e_ui.js`, a `pageDone('bounties')` touch): the layer takes the page's visible height and its grid rows share it (four columns, five above 20 waters), so 20 waters fit an iPhone held sideways with nothing to scroll. One `resize` listener draws the layer again while it is open. Under 520 px of page width it lists three or two across and scrolls (rows would fall under 30 px).
- Phones show names only. PC shows each water's picture (`--th` on the button, `.bq-w.pic::before`); pictures not drawn yet are drawn by the layer one at a time in a calm moment (`bqPics`, `pc/pages_pc.js`; an open event card counts as calm), ending by itself, so every water has its still picture (director: "pc has room to have pictures next to all maps ... just a static one is fine").
- A new `__qa` test: the layer lists every open water, shows no bounty behind it, does not scroll, every name fits its button, a pick shows that water, and the Change mark never sits on the name.
- The old in-page list and its styles (`.bq-car`, the `.bq-th` rules for list buttons) are deleted.

## Bounties, the Nibble Crate by name and its odds (2026-11-27, build 2026.11.27-1833; ships with the water layer)
Director: "nibble crates need more information on odds" and "right now it just says 10 nibbles not actually a Nibble Crate".
- The crate chip (`renderBounties`, `e_ui.js`): "Nibble Crate" with "n Nibbles" under the name (`.bq-ct`). On phones the two chips of a bounty sit one above the other; all three bounties still fit the director's iPhone. Claim all reads "Claim all, Nibble Crates"; the dashboard's claim button reads "Nibble Crate".
- Crate odds: `nibOddsShow` / `nibOddsClose` (`bs_rules05.js`), action `bodds`. A card with one row per kind of Nibble and its chance in a crate and a big crate, read from `NIB_CRATE` (it cannot disagree with the roll), plus "a big crate always holds at least one Epic or better" and "a crate holds 4 to 10 Nibbles". Closes on a press or Esc. Nothing about the odds themselves changed.
- The title band now carries the page-wide buttons (`.bq-acts`): Claim all (when more than one is ready; the line under the title is left out then) and Crate odds. The row under it is the water button and the ready count only, so it stays one line on a phone. A screen under 400 px high shrinks the band to its name and buttons (it used to leave the band out).
- A new `__qa` test: the card's numbers equal `NIB_CRATE`, each column adds up to 100, the sure Nibble of a big crate is named, the card closes, the chip names the crate.

## Bounties, one kind of crate and the director's odds (2026-11-27, build 2026.11.27-1833; ships with the two entries above)
Director: "i just dont see the point of big crates" and "legendary should be 5".
- `NIB_CRATE` (`bs_rules05.js`) is one list, the chance of each kind for every single Nibble: 38 / 30 / 18 / 8 / 5 / 1, Common to Mythic (was 50/30/14/5/1/0 for a crate and 30/30/22/12/5/1 with a sure Epic for a big one). `BOUNTY_BIG` and the `cr` field of `bountyPay` are gone; `nibCrateRoll(n)` takes only the count. A harder bounty's crate holds more Nibbles (4 to 10), nothing else.
- The odds card has one column; "big crate" is gone from the cards, the Learn text and the tester notes.
- `__qa`: the pool test checks the single list (adds up to 100, every kind possible, shares within 3 points over 18,000 Nibbles, the top roll is Mythic); no bounty names a kind of crate.
- Measured the same day, nothing built from it: what bounties take and pay against plain fishing (`docs/reviews/bounty_effort_heavy_2026-11-27.json`, `bounty_effort_mid_2026-11-27.json`; PLAN note 12).

## The Cooler upgrade on the Cooler page (2026-11-27, built as 2026.11.27-2309, tag `rollback/before-ui-polish`; waits for the director's word on the pictures)
Director: "definitely should upgrade the cooler inside of cooler". The first piece of the UI work of this patch.
- `coolerUpHTML()` (`e_ui.js`): the upgrade button, "Upgrade to 50 fish" and its price, drawn by the Cooler page; it uses the existing `buygear` action, so levels, prices and sizes are unchanged. A maxed cooler has no button.
- PC: the page engine moves it into the summary strip beside the count (`cx_pages.js`, the cooler's `acts`). Phones: `mobile/page_cooler.js` puts it at the end of the "Sell all:" row with a short label (an up arrow, the size, the price; the full words are its aria-label), because in the strip it pushed Scrap all onto a second line.
- Tackle (`u_tackle.js`) draws five cards, without Cooler; its "Gear upgrades" count leaves the cooler out. Learn and Help say where the upgrade is now.
- A new `__qa` test: no Cooler card on Tackle, the other five are there, the button on the Cooler page names the next size, buys a level, and is gone at the top level.

## The Cooler page on PC in the director's layout, the lock, and the Inspect card's bonus block (2026-11-28, built as 2026.11.28-0059, tag `rollback/before-ui-polish`)
The director sent two sketches of the Cooler page ("just the layout"; the game's own drawn fish and panels stay) and steered it picture by picture.
- PC only (`pc/pages_pc.js`, `pageDone('cooler')`: `ckLayout`, `ckRows`), built from what the page engine has drawn. A title band (`.ck-head`): "Cooler", a line about the page, a box with the count, the sale bonus and a fill bar, then Upgrade, Sell all and Scrap all; it takes the place of the engine's summary strip. One control row: the Sell all filters, the fishmonger's wish (it had a row of its own: "look how much space fishmongers is taking up") and "Sort by" as a list in place of six chips.
- Fish cards, all the same height ("the fact that cards woudlnt all be the same size is a bad idea"): a lock, the fish, the name with its rarity as a pill, the weight and marks, price and coins per hour, five actions as a picture with its word (Keep, Display, Sell, Scrap, Inspect), and under all of it one line of bonus chips that runs the whole width ("theres room for it to go sideways if the buffs went down just a tade underneath the icons"). A chip is in the colour of its bonus's tier; chips that do not fit become one "+N more" button that opens the Inspect card.
- The lock (shared rule): `f.lk` on a fish in the cooler, action `coollock` (`e_ui.js`), `sellKeep` (`au_fix034.js`) answers true for it, so Sell all and Scrap all pass it by; the single Sell and Scrap buttons still work. Kept by the save as it is (the cooler's fish are stored whole). Director: "I think a lock is good". Phones have no lock button yet.
- Keep stays a button: it mounts the fish in the Trophy Room for good, so the sketch's star would have read as "favourite".
- The Inspect card (`cz_inspect.js`, every platform): bonuses have a set place, a block "In the aquarium" with one chip a stat in two columns (`aqMerged`: bonuses on the same stat add up). Before, they were one line in a badge, cut off at both ends from about six bonuses (qc 268, found by the director: "right now it seems the buffs dont have a set place").
- On chips "aquarium income" reads "tank income" (`AQ_SHORT`; director: "Yes, tank income"); every other place keeps the full name.
- The Cooler's intro line described the aquarium (a leftover: the count and the sale bonus had moved into the strip); it now says what the page is for (director: "why is the cooler explaining the aquarium instead of the cooler?").
- Facts checked for it: a fish holds at most five bonuses of its own (one when caught, a second for a hybrid, the rest from Nibbles, `NIB_MAX_BUFFS`), a titled prismatic three more.
- `__qa`: the lock (on, off, kept out of Sell all and Scrap all, survives loading), every PC card the same height with a lock and a bonus line, the Inspect card's block (one chip a stat, none cut, eight fit).

## Phones: Cooler cards no longer overlap or scroll sideways (2026-11-28, qc 270, seen on the director's iPhone)
- `mobile/page_cooler.js`: a fish card is at least 410 px wide (or the whole width of a narrower page), was 330. On an iPhone 16 Pro Max the page is wide enough for two 330 px cards, but five buttons need about 400, so they ran over the next card and the page scrolled sideways. That phone now shows one column; the page body cannot scroll sideways.
- Reproduced on the PC only at the phone's real size, 956 by 440; the pictures until then were taken at 932 by 430, where one column shows. Phone pictures are taken at 956 by 440 from now on.
- `__qa`: every button of a Cooler card is measured against its own card, the page against sideways scroll, and neighbouring cards against overlap.

## Sell all says what it keeps (2026-11-28, build 2026.11.28-0158)
Director: "cooler shows sell all keeping 1 but i dont have anything locked?" (it was a shiny, kept because "Sell shinies too" was off).
- `sellKeepWhy(f)` (`au_fix034.js`) is the one keep rule and gives its reason in a word; `sellKeep` reads it. `sellKeptText()`: "keeping 1 shiny", "keeping 2 locked" when everything kept shares a reason, the number when reasons differ, and the whole list as the button's tooltip.
- PC cards: a fish the filters keep carries a "Sell all skips it" tag.

## What a look at the pages turned up, fixed (2026-11-28, build 2026.11.28-1457)
The director, on a report that listed things not checked: "you list issues and don't want to fix them?". Looked at and fixed the same day:
- **Cooler on PC in smaller windows** (1440 by 900, 1024 by 640; `pc/pages_pc.js`): the title band and control row were sized for full screen, so the three buttons stacked and one fish was left on screen. Under 1500 px the band and row are smaller, under 1100 px the intro line and the fishmonger's second line give way; the three buttons stay on one line.
- **The chip line was fitted too early:** while the menu opens the panel is narrow (602 px in a 1024 window that ends at 980), so one chip and "+4 more" showed on a line with room for five. The fit runs again whenever the line's width has changed (after the panel's movement, after a resize, twice by the clock).
- **Aquarium header on PC** (`.aqh`): the Nibble strip was a plain grid child in the first column, made that column as wide as itself and squeezed the boosts into a tall stack beside empty space. It is a row of its own now.
- **Aquarium on phones** (`mobile/page_aquarium.js`): the earnings column was squeezed to 63 px, so Feed fish (79 px) lay over the Nibble strip, whose chips were in 15 px type. The column keeps 96 px, the strip is set smaller; under 700 px of width the strip takes a line of its own (it lay over the earnings at 667 by 375).
- The phone scrolling fault (qc 271) is held: the director reported it gone; never reproduced, nothing changed for it.
- **A guard for one-sided changes** (`tools/baseline.ps1 -Check -Untouched phones` or `pc`; director: "I am tired of pc ui changes breaking mobile"): every screen that changed on the side meant to stay untouched is listed under CROSSED and the run ends with exit code 2. Proven both ways on this build, whose only screen changes are the phone Aquarium pages: `-Untouched phones` listed those 6, a plain check listed the same 6. One run of the comparison wobbled (137 differences in both of its passes, 6 again on the next run; qc 266).

## The Quests page on PC in the director's layout (2026-11-28, tag `rollback/before-quests-pc`)
The director's sketches of Quests (`docs/reference/ui_layouts/quests_*.png`); for Learn, Find and Help he chose the second arrangement (director: "B: second version"; "Start Quests now").
- PC only, `pc/ui_quests.js` (new, `pageDone('quests')`), built from what the shared page draws (`cw_pages08.js`, `q8html`): its lessons, answers and Go buttons are moved, never copied, so what they do and `__questsQC` stay the same. Phones keep their layout.
- A title band on every tab (`.qp-head`, in place of the engine's strip): Quests, the page's line, Next goal (a click goes there), Waters open, Lessons read with a bar. Under the tabs, a side column with the tab's name and its number.
- Goals: the next goal, the live event, what waits and the voyage in the side column; "Your journey" shows every water as a card with its picture (`pcThumbs`, the Bounties picture helper made shared), a tick or a lock, and for a closed water what opens it and its price; a card opens the Map. An end-game water that is still "Uncharted Waters" shows no picture.
- Learn: a search (title, line and text), Expand all, Collapse all; the groups fold (all but the first two folded at first, remembered while the page is open); a lesson is a button and its text opens under its group (the shared lesson block moves there, which marks it read).
- Find: every place a card, every page one button; places take as many of four columns as they have pages, so short ones share a row; "Header · " is left off the place names (the side line says it).
- Help: a search and the questions in four groups (a fifth field in `Q8_HELP`: Fishing and fish, Aquarium and earnings, Upgrades and progress, Game and settings).
- Smaller windows: four water columns at 1500 px and below; at 1100 and below one column, the side column's name and count left to the band.
- Fixed on every platform: the Help answer "What are Fish Nibbles?" had no page name, so its button said "undefined" (qc 274).
- `__pcSpec` (`pc/pages_pc.js`, test builds only) knew only the old summary strip and sizes, so the full sweep failed 3 checks a save on the Cooler and Bounties, whose larger sizes and own title bands the director asked for. It now lets a page on the director's own layout have its band in place of the strip and only the sizes listed for it (`OWN`: Cooler 19 px text, 54 px buttons; Bounties 17/21/26/38 px text, 46/50 px buttons; Quests none). Sweep on new, mid and heavy: 0 failed.
- Proven: `tools/baseline.ps1 -Check -Untouched phones` changed on phones only Quests › Help, and with the old "undefined" text put back for one run no phone screen changed, so the fix is the only thing that reached phones. The PC Map page shows the water pictures at once after a visit to Quests (they are drawn there and kept): the same pictures, earlier.

## Quests on phones, and the Quests texts checked against the game (2026-11-28)
Director: "Yes, build it" (the phone mockup), then: "does the quest tab inside of it in all parts have all information needed? and is it all accurate?"
- The layout code moved from `pc/ui_quests.js` to a shared file, `cw_quests_view.js` (the page's structure is the same everywhere; each platform styles it): `pc/ui_quests.js` keeps PC's styles, `mobile/quests08.js` adds the phones'. The water-picture helper is shared too (`waterThumbs`, was `pcThumbs`; the PC Bounties layer uses it).
- Phones, after the mockup: a slim title band with the three numbers beside the name (their words drop below 760 px), the tabs, no side column (the Goals tab keeps the goal on one line with its button at the right, the live event, what waits as cards, the voyage); water cards four across (three on a small phone, two in a narrow window); lessons three across (two); Find's pages in as many columns as fit; Help's groups one under another.
- Every lesson, help answer and Find line read against the game's rules. Wrong or missing, now fixed (shared text, every platform): the weather lesson left out Blood Moon and that Storm fish fight 20% harder; the Cooler lesson left out Scrap and the lock (the lock only on PC, where it exists); the fishmonger's wish is no longer "at the top" of the Cooler; Scales also come from event challenges (and bounties, in the Rods lesson); Mystery Crates also come from Angler Ranks, mythic catches, the Boardwalk games and the Prize counter; setting sail keeps your rods and Scales, moves aquarium fish to the Trophy Room and halves your Nibbles (the lesson and the help answer had left these out); the PC Cooler button is called Display, so the lesson says Display on PC and To aquarium on phones; "My cooler is full" names Scrap all. Find is built from the menus themselves, so it cannot fall behind.

## Quests on PC fits the screen (2026-11-28)
Director: "not everything fits on the screen, and goals has alot of empty space near it" (screenshot at 1920 by 1080: the Goals side column ran off the bottom while the journey left empty room beside it).
- Goals on PC: the goal (its button at the right), the live event, "Waiting for you" (two across) and the voyage sit in one row above the journey, which takes the whole width; the tab's own icon, name and line are left out there (the tab button names it). "Waiting for you" and its list are one block now (`.qp-wait`, `cw_quests_view.js`).
- At 1500 px and below the water cards stay five across, 70 px tall, so all twenty fit at 1440 by 900.
- Find: places pack into five columns (were four), so every place fits at 1920 by 1080 and 1440 by 900.
- Looked at: Goals, Learn, Find and Help at 1920 by 1080 (heavy save) and Goals and Find at 1440 by 900 (mid save): nothing below the fold; phones' Goals unchanged.

## "Rare bonus" is "rare fish chance" (2026-11-28)
Director: "i think rare bonus is too vague. Junk chance make sense. because you can actually fish junk."
- Text only, nothing in the rules changes: the stat name `BK.rare` (`b_data.js`) and every line that said "rare bonus" (Paths, voyage milestones and relics, the streak boost, the rods page) say "rare fish chance"; the Stats row "Rare odds" says the same. "Junk chance" stays. Sentences that speak of "rare odds" in passing stay as they are.

## The Rods page on PC in the director's layout (2026-11-28)
Director: "build the rods page now" (sketches `docs/reference/ui_layouts/rods_page.webp`, `rods_change_rod.webp`; the earlier talk: presets keep a rod with its attachments, no Auto equip).
- PC only, `pc/ui_rods.js` (new, `pageDone('rods')`), built from what `renderRods` and the presets box draw; their buttons are moved, never copied. One page in place of Your rods, Rod rack and Attachments.
- Top left: the rod in use (picture, name, level, stats and the level bonus; Upgrade with its price or Max level; Change rod) and its slots ("Attachments (used / slots)", Clear all when one is fitted). Top right: the three presets, empty ones on one line. Scales in a pill at the right of the Upgrades pages row (taken away by a page step on every other page).
- Below: "All attachments" with how many you own, filtered by All, Owned and Not owned; five across (four at 1500 px and below, three at 1100).
- Change rod: a layer over the page with the current rod, a search, All, Owned and Not owned, and every rod six across with Equip, Equipped, Buy and its price, or how to get it (hidden rods stay "???"). Equipping closes it; Escape or × closes it without closing the menu.
- The engine's "Rod in use" strip (it showed a dash: it looked for a preset card's name) is gone with the strip. `__pcSpec` knows the page's own layout (`OWN.rods`).
- Looked at: 1920 by 1080 on the heavy save (everything fits on one screen) and 1440 by 900 on the mid save (no attachments owned: Buy on every card); search, filters, equipping from the layer, Escape, Clear all and the Scales pill tested by hand, no errors recorded.
- Phones: a mockup, `docs/reference/ui_layouts/rods_phone_mockup.png`, not built.

## Rods on phones, and presets that say what their attachments do (2026-11-28)
Director: "yes build it. i also have some complaints about the pc one tho. in presets, you cant see what the attachments do, and remember i want the rods to be more balanced too".
- The Rods layout moved from `pc/ui_rods.js` to a shared file, `cw_rods_view.js` (structure once; PC styles stay in `pc/ui_rods.js`, the phones' are `mobile/rods08.js`, new). The slot pickers moved there too (they were a PC full-HD step in `pc/ui_round5.js`): every platform and window size gets one picker a slot.
- On phones the rod card got its `rodnow` mark after the page steps had run, so the layout looks for the "In your hands" card itself.
- Phones, after the mockup: Scales at the end of the Upgrades pages row; the rod in use with its slots beside the presets (one column below 760 px and in a narrow window); attachments three across, rods in Change rod four across (three on a small phone, two in a narrow window).
- Presets (PC `rodPresetsHTML`, phones' own version in `mobile/polish08.js`): each attachment shows its stat at the tier you own ("Magnet Tip +30% junk chance").
- The Rods intro said Scales come only from rare fish; it now names bounties and event challenges too.
- Rod balance: recorded in PLAN for the next patch's rod rework (one stat a rod, every rod good in its own way); no numbers changed.

## Every rod has 3 slots (2026-11-29, tag `rollback/before-rod-slots`)
Director: "give every rod 3 slots" (from the rod balance draft: a slot holds a whole attachment, so 1- and 2-slot rods gave less).
- The slot count of all 18 rods is 3 in the rod lists (`d3_update.js` RODS, `d8_v21.js`); was 1 for Bamboo, Willow and Pondmaster and 2 for seven others. Everything else follows the rod's slot count (the slot pickers, Clear all, presets, the rod cards). A rod's attachments and presets in old saves stay; the new slots start empty.
- A balance change the director asked for; the rest of the rod draft (one stat a rod) waits for him and Cam.

## The rod rework, a steady rest wait, no "Epic or better here" on rods (2026-11-29, tags `rollback/before-rest-fixed`, `rollback/before-rod-rework`)
Director, over the evening: one stat a rod, no two sharing one, every rod good in its own way, the better rods carrying the more important stats ("not supposed to give more"); hook window, cast distance, snag strain, fish temper, rare-fish hold-back, extra line and favourite food pull off the rods; "the first rod probably doesnt need anything"; "rest mode speed is a good one"; "chill rod should go at least up to 200%"; "i dont see the need for resting to be a range"; "also include the new rods into this one please"; "i think this stat is redundant in the rods list too" (Epic or better here). The table and how it was made: `docs/reviews/rod_balance_draft.md`.
- Rod data (`d3_update.js` RODS, `d8_v21.js`): each rod's `st` holds its one stat at level 0 and a new `up` what each level adds; `rodStat(r,k,L)`. `rodBonus` drops the shared +3% reel, −2% tension, +2% rare a level; Willow Rod's rare fish chance counts at night only.
- Three new stats, only rods give them (`BK2`): new species chance (Knowledge Rod: a step on `catchW` raises every fish missing from the Fish Log, like a hunt), rest mode speed (Chill Rod: divides the rest wait), Scales chance (Abyssal Spire: the Scales a catch pays, the extra part of a Scale as a chance).
- Fibreglass Rod is the Knowledge Rod, "Mmmmm, indubitably." (same id `fibre`, so saves keep it). "Junk chance" reads "oddity chance" everywhere (`BK.treasure`).
- Rod texts: a rod shows its stat at its level and its level-10 value (`rodStatLine`), on the page, the Change rod layer, Stats and the header's gear summary; Bamboo "No stat of its own: the starting rod". The Rods lesson in Quests says how rods work now.
- Resting (`r_rest.js` `restBiteTime`): one fixed wait, 6 min 30 s, 1 min 45 s with Lazy Days at full rank (the middles of the old 3 to 10 min and 30 s to 3 min); the Lazy Days text says so. Feel call.
- The "Epic or better here" line on rod cards is gone (the `renderRods` wrap in `bj_polish036.js` deleted: a wrap layer fewer). Bait and Lucky Charm keep their odds lines.
- `__qa`: a new test for the rework (one stat a rod and no two share one, none of the dropped stats, levels give exactly their table value and nothing else, 3 slots, new species ×(1+stat) on a missing fish, Chill Rod at level 10 makes resting three times as soon, the rest wait is one number, the oddity chance name, the Knowledge Rod).
- Old saves: rod levels stay; a level just gives its new value. Rod descriptions other than the Knowledge Rod's are unchanged (some no longer match their stat: open for the director).

## Joystick Rod, Post Taco Bell Rod, rod descriptions that match (2026-11-29)
- Willow Rod is the **Joystick Rod** ("Wiggles like a branch. Always up for a game."): minigame chance, a new stat (`BK2.mini`): the 12% chance of a minigame after a catch (`p_games.js`, once 6 catches have passed) is raised by it, +50% at level 0 to +150% at level 10 (18% to 30%). Director: "a rod that gives minigame chance ... and a new nickname for the willow one".
- Carbon Pro is the **Post Taco Bell Rod** ("No stat. Just noises. Trust us, you will hear it."): no stat; while it is the rod in use, `sfx.cast`, `sfx.bite` and `sfx.catch` play rude noises (`fart(n)`, `c_logic.js`: short low wobbling buzzes over a rumble, made by the game's own sound maker, no files). Director: "Post taco bell rod-fart noises". The rod text says "No stat: funny noises instead".
- Descriptions that pointed at an old stat now match: Frostbite Rod ("Cold to the touch. Odd mixes turn up in the chill.", hybrid chance), Coral Caster ("Grown, not built. Every catch teaches you something.", XP), Golden Rod ("Solid gold. Aquarium visitors pay extra to see it.", aquarium income), Starcaster ("Casts so far the line touches the stars. Its fish sell like stardust.", sale price).
- Line tension and rare fish chance at night are on no rod now (director: line tension "sucks"; a stat with a condition breaks the rule).
- Fart variety (director: "add variety in the farts please a decent bit at that"): eight kinds picked at random each time (`FARTS`, `c_logic.js`): the classic brrrt, the low rumbler, the squeaker, the machine gun, the sad trombone, the wet one, the hiccup, the stairs; a catch plays the longest.
- Every rod description matches its stat (director: "make sure all rod descriptions are updated"): Pondmaster, Rusty Old Rod, Reef Runner, Chill Rod, Storm Rod, Abyssal Spire and Magma Rod also got new lines.

## The director's notes of 2026-11-29 (test builds only; stamp on publish)
| Change | Where | Notes |
|---|---|---|
| Tackle: one price curve for every item, 500 to 35 million (`TACKLE_COST`) | `b_data.js` GEAR | director: "equal cost accross the upgrades, i think 35m is a great final cost"; the steps between are a Feel call |
| Line tops out at 200 lb (90.72 kg), ten upgrades like the rest (was 11, to 137 kg / 302 lb) | `b_data.js` | saves on level 11 load as 10 (migrate clamps); the strongest top-water fish now pull harder than the best line: fights there get harder (for Cam) |
| Rod levels: one curve for every rod, coins = `TACKLE_COST` (last 35 million), Scales ×5 (10 to 1,000, 3,850 a rod) | `d3_update.js` rodUpCost | director: "adjust the upgrade cost accordingly of rods scales, rather than nerf scale aquisition"; `ROD_TOP` and `roundNice` removed |
| Bounties pay ×5 Scales (10 to 60) | `bs_rules05.js` bountyPay | director: "you'll have to increase bounties scales for it to actually be worth it too"; Feel call |
| Post Taco Bell Rod: real fart synthesis (`fartBuf`: an uneven buzz of air flaps with flutter, breath and a muffled body), eight kinds | `c_logic.js` | director: "farts dont sound like farts at all" |
| Every "rare odds" in game text reads "rare fish chance" | `b_data.js`, `d5_v16.js`, `d8_v21.js`, `z_stats.js`, `cw_pages08.js` | qc 276; a `__qa` test refuses the old words |
| A new voyage leaves uncollected aquarium coins behind | `e_ui.js` retireok | qc 277 |
| Rods page fits one screen: PC (rod row, tighter slots) and phones (rod and three slots; attachments three full rows, sized from the page height `--rd-h`, flavour line hidden, tier dots hidden, the page stops at the attachments) | `pc/ui_rods.js`, `mobile/rods08.js`, `cw_rods_view.js` | director's phone and PC screenshots |
| Phones: Change rod no longer focuses search on a touch screen | `cw_rods_view.js` | qc 278 |
| Phones: the Live chip writes each second short while the bar keeps it short; fixed-width digits | `mobile/header08.js` | qc 275 |
| Voyage milestones: "Show fewer" once opened | `ch_voyage.js` | qc 279 |
| One set of line icons for every platform (`LINE_ICONS`, `lineIcon`); PC page tabs and its search button use them | `cw_icons.js` (new, shared), `pc/ui_icons.js` (new), `mobile/theme07.js`, `mobile/quests08.js` | director: "some icons dont match on all platforms" |
| Scales in the top bar beside the coins (`#hudscales`, shared HTML), the level's XP numbers (`#xptxt`); PC: Level, Coins and Scales in one block, the left column one width `--pcMe` (290 px, was 190 in a dozen places), XP numbers inside the bar; phones: Level, Coins, Scales, Fishing at | `a_head.html`, `e_ui.js` (the HUD key now holds Scales), `pc/ui_header.js` and the files that used 190 px, `pc/pages_pc.js` (Scales opens Rods), `mobile/header08.js` | director, 2026-11-29, with his pictures of the header |
| Rods: Scales in the rod card (the pill and its clean-up step left the row of pages); presets in a card like the rod's, the same height, gold-dot heading; empty presets "Save current rod" on every platform; phones: the top part fills one screen (`--rd-h`), the presets fill their card evenly | `cw_rods_view.js`, `bz_rods06.js`, `pc/ui_rods.js`, `mobile/rods08.js` | director: "presets doesn't line up", "a little neater", "scales ... out of place" |
| The level's XP shows as a percentage (exact numbers on hover) | `e_ui.js` | director: "numbers are gonna get too cramped at higher levels" |
| iPhone: the test notes no longer open a second time right after What's new showed them (`NOTES_SHOWN`) | `d3_update.js`, `bt_testnotes.js`, `pc/ui_patch_reader.js` | qc 280: "Let's fish" seemed to do nothing at start |
| iPhone full screen: a phone is never taken for a tablet (physical screen size), scroll reset and re-measure on the full-screen switch and view resize, never while typing | `mobile/tablet08.js`, `ios/ui_homescreen.js` | qc 281; not verified on the iPhone |
| Phone presets: each at least as tall as its words, the empty ones share the rest; preset text 12 px | `mobile/rods08.js` | director: "Presets don't fit the menu on mobile" (three attachments cut off) |
| Presets: the rod level as "Lv N" in the card's top-right corner, out of the text (PC and phones) | `bz_rods06.js`, `mobile/polish08.js` | director: "You can say LV instead of level and potentially move it into the top right of preset cards" |
| Phones, top bar: when out of room the water's name is shortened (…) before Bounties steps aside | `mobile/header08.js` | director: "Bounties need to be on the top header on mobile" |
| PC Feats: the live reader back (groups on the left with count, bar and finish-all reward; the chosen group's feats on the right; no To do/Done tabs, strip or intro); `__pcSpec` knows its own layout | `pc/ui_feats.js` (new), `pc/pages_pc.js`, `build.ps1` | director: "why does feats on live build pc look way better than pc test build?" (the shared page engine of 1d80d0b dropped it) |

## The Feats batch (2026-11-29, test builds)
Director, 2026-11-29: "are all of them attaineable and good?", "double them", "a feat category stat buff for all stats accross our stat sheet", "the more section needs to be changed and named properly", "accuracy is huge in reading feets". Every finished feat keeps its id, so progress carries over; group rewards are worked out from the finished feats each time.
| Piece | Defined in | Note |
|---|---|---|
| Twelve Feats groups, one for each stat in Stats › Bonuses (`STAT_SHEET`); every feat in exactly one group; Waters found by the `set_` id (Tide Pass 50, "Master of tides", sat in Waters by its name) | `bm_ui04.js` CATS, `b_data.js` STAT_SHEET, `z_stats.js` | new groups Hotspots & surprises (hot10, hot100, frenzy5, frenzy100, star1, storm) and Paths (paths5, paths10, paths15, pathrank: the old "More"); streaks moved to Catching, Into the dark to Progress; "Aquarium & home" is "Aquarium" (homes are no longer customised) |
| Group rewards doubled, a different stat each: Catching bite, Hotspots & surprises hotspots, Collection sale price, Legends & myths rare fish chance, Pets trophy, Waters XP, Aquarium +20% aquarium income, Style shiny, Gear reel, Boardwalk & events +20% oddity chance, Progress line tension (was XP), Paths fish temper; the rest +10% | `bs_rules05.js` FEAT_CAT_BONUS | Feel calls; reward text through `fmtB`, so line tension and fish temper read "−10%" |
| Feat texts say exactly what to do (falling star, perfect hook, streak, hotspots, frenzies, petting, angler rank, derby medals, Paths "chosen at once", oddities); tap/click per device; "Find all N" counts read when shown (the oddities said 54, there are 300); storm counts Epic or rarer (Mythic counted, the text said Epic or Legendary); "Daily grind"/"Creature of habit" → "Bounty hunter"/"Most wanted" | `c_logic.js` FEATS, `d8_v21.js`, `cg_paths.js` | qc 282 to 285 |
| Feats intro line: "two bring a new pet" (three pets and two rods come from feats) → "Each feat pays coins and a crate; some add skill points, a pet or a rod." | `e_ui.js` | |
| PC Feats column: twelve groups fit 1440 by 900 (bar inside the button's bottom edge, tighter gaps) | `pc/ui_feats.js` | |
| `__qa` "Feats groups": every feat in one group, a different stat each, every stat of the sheet covered (proven: Progress set back to XP fails it) | `bn_qa04.js` | |
| `tools/measure.ps1 -Script feats`: every feat with its group, target and the counts that decide whether it can be finished | `tools/measure/feats.js` | |
| Market Rush: a true +30% on every save (its formula left out the Feats sale-price bonus; 29.4% on an end-game save, 28.8% once that bonus doubled) | `bk_events036.js` | qc 257 |
| The sweep's PC-versus-phones check knows PC Feats has its own layout (no To do / Done tabs, as on live) | `tools/sweep.html` PC_EXCEPT | |
| Master of the voyage waters paid 0 coins: now 4M (Animal Farm) to 9M (Mount Olympus), a Feel call; under 10M keeps the pop-up within 80 letters | `c_logic.js` FEATS | qc 286 |
| Hotspot feats: "Land 10 catches in hotspots (oddities count)": the counter takes every catch from a hotspot | `c_logic.js` | qc 287 |
| `tools/measure.ps1 -Script reach`: proves every "all of them" feat can be finished (every fish catchable at its water at some hour, every oddity drawable, every hat, pet and rod with a way in, the caps high enough); 0 problems on 2026-11-30 | `tools/measure/reach.js` | |

## The Feats batch, part 2 (2026-11-30, test builds)
Director, 2026-11-30: "make sure all of the feats have 15 total if they dont already (leave all of them in the game that are in)", "can they all give 1", "build all 87 of them taking the best choices from our current new list but i want to approve and decide them".
| Piece | Defined in | Note |
|---|---|---|
| 87 new feats (186 in all), every group at least 15 (Collection 16 and Waters 20 unchanged); each 1 skill point, coins in five sizes (2,000 to 25M, Feel calls), a big crate as every feat with a point | `c_logic.js` (block after FEATS, helper `F`), `bm_ui04.js` CATS | the list: `docs/reviews/feats_proposal.html`; built for the director to approve on the test builds |
| Two new counters, kept by `migrate()`'s Object.assign of stats/gstats (no save rule needed): `stats.stormLeg` (Legendary or rarer in a storm), `gstats.nibFed` (Nibbles fed) | `c_logic.js` landFish, `ce_nibbles.js` nibFeed | start at 0 for everyone |
| Feat texts that name a count read it when shown (`Object.defineProperty`, never `Object.assign`, which read the text at load before DECOR existed and stopped the game starting: caught by the start-up check) | `c_logic.js` | |

## The Feats batch, part 3 (2026-11-30, test builds; the director's list of the night)
| Piece | Defined in | Note |
|---|---|---|
| Every feat gives exactly 1 skill point, no coins, no crate; a feat's pet or rod stays (the only way to them); the `coins`/`pt` fields are gone from every feat | `c_logic.js` checkFeats and FEATS, `d8_v21.js`, `cg_paths.js`, `e_ui.js` (card: "+1 skill point"), `cw_pages08.js` (Learn) | director: "gold shoudlnt be a reward at all, i just want 1 skill point for all of them"; finished feats keep the points they paid |
| Group rewards +30% each: Catching reel speed, Hotspots & surprises hotspots, Collection sale price, Legends & myths rare fish chance, Waters XP, Aquarium aquarium income, Style shiny chance, Gear trophy chance, Boardwalk & events oddity chance, Progress line tension, Paths bite speed; Pets doubles pet bonuses (`'pets'` in FEAT_CAT_BONUS, a bonus step adds `petSum` once more; Stats shows the doubled Pets column) | `bs_rules05.js`, `z_stats.js` | the director's numbers |
| The ceilings (line tension 60%, fish temper 70%) hold after every bonus step | `c_logic.js` bonus() | qc 288 |
| Feats by ladder: fish in a row 10/25/50/100/200 (Warming up, Hot hand, Can't miss, On a roll, Unbroken line), species 50/100/250/500/750/all, oddities 50/100/500 repeats and 200/all different, Tycoon 1B, Fish scholar = every mastery star on 25 species, Tinkerer 5 (Fully kitted is 10); removed: Line shop's best customer, Quick draw, Ten thousand casts, Wish list, Starry-eyed, Birds of a feather, New look, Fished-up fashion, Outfit change; new: Seasoned angler (3,000), Night shift, Rainbow's end, Blood moon rising, Trophy hall, Hoarder, Pet whisperer; shiny feats moved to Style. 185 feats | `c_logic.js`, `d8_v21.js`, `bm_ui04.js` CATS | new counters `stats.night`, `stats.rainbowShiny`, `stats.bloodEpic` (landFish) |
| Inside a group the feats keep CATS order (ladder order), no longer "closest to finishing first" | `bm_ui04.js` organize | director: "catching fish 10 30 50 100 times ... should all be grouped together" |
| Feat cards found by `data-fid`, not their name: a just-finished feat's "New" badge put it in a group "More" | `e_ui.js`, `bm_ui04.js` | qc 289 |
| PC Feats: the group column reaches the bottom of the screen (groups share the height), cards three across and larger (title 20 px, the PC type scale) | `pc/ui_feats.js` | director: "fit the whole screen", "cards to be bigger" |
| The list page is made from the game (`tools/measure.ps1 -Script feats`), every feat in page order with its status | `docs/reviews/feats_proposal.html`, `tools/measure/feats.js` | |

## Feats on phones and clear test notes (2026-11-30, test builds)
Director, 2026-11-30: "Mobile still has the old load out for feats, any chance we can update it to match the pc version? And can make it work for mobile?" and "the patch notes are absolutely horrendously organized and worded".
| Piece | Defined in | Note |
|---|---|---|
| The Feats layout is shared: groups on the left, the chosen group's feats on the right, no To do / Done tabs, no count strip (the page engine builds no strip for Feats); the group column reaches the bottom of the page area and scrolls when the groups do not fit | `cw_feats_view.js` (new, core; moved from `pc/ui_feats.js`), `cx_pages.js` (Feats: no strip), `bm_ui04.js` (every feat shown on every platform) | |
| Phone looks: held sideways a 208 px group column (168 px on phones under 780 px wide, long names on two lines) and cards two across (one on small phones); a narrow window: the groups as one row of chips above one column | `mobile/feats08.js` (new phone layer) | 956×440, 915×412, 667×375, 440×460 looked at |
| PC keeps only its looks; the group column scrolls if it ever runs out of room | `pc/ui_feats.js` | |
| The test notes' "New in this build" rewritten as one current list in three headed parts (Feats, Top bar and Rods, Fixes); lines from earlier publishes that later changes overrode are merged | `pc/notes_test.js`, `mobile/notes_test.js` | publish-test skill: the section is reread and rewritten before every publish |
| Feats: no To do / Done tabs on any platform (the page splitter no longer splits Feats; they came back on phones once a feat was finished and showed one group's cards under another's heading) and the leftover tab and "Show all" listeners removed | `x_sections.js`, `bm_ui04.js`, `cw_feats_view.js` | qc 290, the director's iPhone |
| Finished feats always show a full bar (a feat finished under an older, lower target showed its progress toward the new one) | `e_ui.js` | qc 291 |
| Group rewards read "30% increased reel speed" / "30% reduced line tension" (they add to your other bonuses, not to your base); the group column leaves out "forever" (the banner keeps it) | `bs_rules05.js` featBonusText, `cw_feats_view.js` | director: "labeled as increased stats not base" |
| Tackle on phones held sideways fits one screen: tighter cards, every word kept (27 px to spare at 956×440) | `mobile/pages08.js` | qc 292, the director's iPhone |

## Maplewoods and the buildings check (2026-11-30, test builds)
Director, 2026-11-30: "make sure fish match the new maple woods map? And it's not called maple wood hollow anymore, just "Maplewoods"", "take screenshots of all buildings on each map and check it for realism when it comes to physics or errors in the design", "make the changes while only making sure you've double checked and viewed it yourself".
| Piece | Defined in | Note |
|---|---|---|
| Maplewood Hollow is **Maplewoods** (card, bait note, comments) | `cm_waters.js`, `cn_waterart.js`, `cv_homefmt.js`, `cw_homes.js`, `w_maple.js`, `docs/MAP_THEMES.md` | id stays `blossom` |
| 52 autumn-hollow fish in place of Cherry Blossom Lake's koi; a water's fish entry may carry its old id as a third part (`Name|note|oldslug`), so saves keep every Fish Log entry, aquarium fish, feat, size, value, strength, rarity and time (proven: `tools/measure.ps1 -Script water_fish` before and after, identical except names, notes and colors); autumn colors for the water; "Pumpkin Spice" drew blue (the "ice" in "spice") and became Pumpkin Latte Fish, Crow Feather Eel drew orange and became Crow-Black Eel | `cm_waters.js` | fish pictures looked at (`__fishSheet`) |
| Every water's building pictured in daylight (`__homeSheet`, one water at a time, zoomed) and checked for physics; five fixed, each looked at again after the fix: Willow Pond's cupola stood on the roof's tip with a flat bottom just above it (now a base cut to both slopes, the post and bell styles start on the roof); Maplewoods' stovepipe stopped short of the roof and ran into the leaves (now through the roof, a cap clear of the canopy, the night smoke from the cap); the Nile boat's mast was drawn behind its sail and a column, so the sail seemed to hang in the air (now in front); Circuit Lake's NOODLES sign posts were thin and dark and stopped above the pod's round end (now lighter, thicker, down to the curve); The Buffet's first background broccoli stood behind the gingerbread house and looked planted on its roof (the row starts one tree later) | `cw_pondhouse.js`, `w_maple.js`, `cw_homes.js`, `cw_capsule.js`, `w_buffet.js` | qc 293 to 297 |
| 17 Maplewoods names clashed with fish elsewhere (the deep QC test: "every fish has its own name"): each got a Maplewoods twist that keeps its fish type (Golden Leaf Shiner, Bronze Bass, Bridge Sturgeon …); ids re-proven unchanged | `cm_waters.js` | |
| Surroundings check (director: "Do the other buildings have any issues with terrain or anything around it making it unrealistic?"): the water, ground and supports around every building zoomed in daylight; five fixed and looked at again: Maplewoods' tree trunk stopped flat at the waterline (now goes on under it, flaring into roots, sinking into the murk); Frostbite's ice shelf sat wholly above the water (a pale submerged mass now fades into the deep under it); the Florida Keys stake-out pole stopped just under the surface on a dark block, and The Buffet's giant fork just under the soup (both run on down and sink in with depth); the Amazon palafito's stilts kept full colour under the water (now murky with depth, like every other support) | `w_maple.js`, `cw_homes.js` (frost shelf), `cw_skiff.js`, `cw_ginger.js`, `cw_palafito.js` | qc 298 to 302 |
| Design pass on the buildings (director: "Are you confident they look good? ... I want you to do it without me first"): the Keys outboard is a real outboard (rounded cowling, leg, cavitation plate, propeller; it read as a mailbox); the Amazon palafito has full-storey walls and a lower thatch (it read as a mushroom) and its hammock has wooden posts, tie ropes, a striped sling and fringe, a person long (it read as a velvet rope); the Maplewoods limb ends in a leaf cluster (a bare brown pipe before); Stonebrook's hoist carries a burlap sack hung above the doorway (the pale oval at head height read as a lantern); the Trench lifeboat reads ATLANTIS, worn at the front ("..ANTIS" looked cut off); the Nile awning has lapis stripes (it merged with the sail); the trawler's wheelhouse has plating seams, rust streaks, window frames, a roof handrail, a radar scanner, a searchlight and a life ring | `cw_skiff.js`, `cw_palafito.js`, `cw_homekit.js` (hammock), `w_maple.js`, `cw_millhouse.js`, `cw_castaway.js`, `cw_reedboat.js`, `cw_trawler.js` | each looked at in daylight, zoomed, after the change; the Rockies (the reference), the buildings running off the left edge and Willow Pond's boat-bay door left as they are on purpose |
| Fish check of every water (director: "7 is a good idea"): all 1,040 fish read against each water's theme, colors against color words, bodies against body words (`tools/measure.ps1 -Script fish_check`), sheets looked at. Fixed: Stonebrook's Arapaima and Golden Dorado (Amazon fish) became Flathead Catfish and Palomino Trout; Saltmarsh's Barracuda, Goliath Grouper and Hammerhead (tropical) became Sea Trout, Atlantic Halibut and Porbeagle Shark (ids, sizes, values and rarities kept); Silver Pike drew green (now silver); "ghost" drew black (Glacier Ghost Trout, Ghost in the Mainframe: now pale); Lemon Shark drew red (now yellow); "ice" inside a word drew blue (Pancake Plaice, Fried Rice Rudd, Out of Office Oarfish: `\bice\b`); a renamed fish takes its body from its new name, not its old id (the Porbeagle had a hammerhead's head, the Halibut a grouper's body), skips its old id's special body and the random body pass | `b_data.js`, `cm_waters.js`, `i_fish.js` (`FISH_RENAMED`, `sp.rn`), `cq_traits.js` | the other 17 waters' lists fit their themes |
| Fish-description check (director: "2"): all 1,040 fish notes read with their names and times (`tools/measure.ps1 -Script fish_notes`, new: lists notes that promise a time the fish does not keep, and shared notes). Fixed: two shared notes (Tiger Muskie had the Muskellunge's line, Scaleless Black Dragonfish the trench Black Dragonfish's), Ninespine Stickleback said five spines, Coastal Garfish and Wreckfish repeated their water-mate's line, four notes promised the wrong time (Owlfish "only at night" and Harvest Moon Carp "only under the moon" bite any time; Zander and Pacific Saury said dusk, they bite at night); British spellings in names and notes made American (Gray Mullet, Harbor Cod, Sulfur Goby; grey, armour, metre, kilometre, centimetre, honour, labours, jewellery, sulphur, recognises, apologises, swivelling, traveller, number plates, jumper, Mum, full stop). Jokes kept, details kept, ids unchanged. New QA test "fish names and notes": American spelling and no shared note, proven by planting "Grey" once | `b_data.js`, `az_fish036.js`, `cm_waters.js`, `bn_qa04.js`, `tools/measure/fish_notes.js` | Fish Log, catch cards |
| The same spelling rule on the rest of the game's text (TEXT_STANDARD 6, American everywhere players see it): "Favourite" became "Favorite" everywhere (pets, favorite foods, Gourmet, Paths, toasts, search words), Settings "Meters (m)", music "Harbor acoustic" / "Harbor strings", the Harbor event line, the Saltmarsh card's "Gray dunes", the eye color "Gray", the shop color "Silver Gray"; saves store none of these words. Old test-build and release notes left as written | 30 files (`grep favorite`), `d2_extra.js`, `j_music.js`, `bk_events036.js`, `b_data.js`, `b2_wear.js`, `w_wardrobe.js` | every page |
| Weather (director, 2026-11-30: "Rain is facing the wrong way. Also can we make weather effects look better?" and "make sure only weather that makes sense appears in the right maps"): rain redrawn in three depths along its own fall (down and with the wind, like the clouds), heavier, dimmer at night, with splashes off the dock; the Deep rain sheets and the sea storm curtains lean the same way (qc 303); rain and storms put an overcast cloud cover over the sun, moon and stars (rain gloom .38 to .55); `WX_ONLY` / `WX_NOT` / `wxFits` in `b_data.js`: Aurora only at Frostbite, Rockies, Midnight Deep, Starfall; no Rain, Storm or Rainbow on the Nile; no Rainbow on Frostbite; elsewhere that slot is Clear (qc 306; a Feel call); the nine newer waters get `wx3SkyLayer` and `wx3WaterLayer` (qc 304); night and dusk colors a newer water leaves out are mixed toward its base water's (qc 305), the Buffet's own land and the Amazon falls darken at night; rain drops use their own random numbers; `anglerSc()` is the one place the angler's size comes from (no change yet); QA test "weather fits the water" (proven by removing the rule once); `__mapQC` measures moments from settled scenery with fixed random numbers (qc 307) | `d_draw.js`, `ap_weather033.js`, `av_sea034.js`, `w_deep.js`, `b_data.js`, `bm_ui04.js`, `z_stats.js`, `cn_waterart.js`, `w_buffet.js`, `w_amazon.js`, nine `w_*.js`, `bn_qa04.js` | every water in rain, storm and at night |
| Angler size (director, 2026-11-30: "B", from three phone pictures): `anglerSc()` is `clamp(H/550,.6,1.25)` (was `clamp(H/420,.7,1.25)`), so the angler, his pets, shadow and resting pose stay under about 0.115 of the scene's height; on the iPhone (scene 383 tall) he is 0.70 instead of 0.91, a quarter smaller beside the buildings; PC full screen at 1920x1080 keeps 1.25 | `d_draw.js` | every water, phones and small PC windows |
| Wardrobe on phones (director's iPhone pictures, 2026-11-30: "looks like shit now"): the preview canvas is absolutely placed inside its box, so the "auto" grid column follows the box (height x 298/321) and never the canvas's 520px, which Safari used (qc 309); new QA test forces the canvas to ask for 520px and checks the column still fits the preview (proven: with the old rule the column became 522px) | `bm_ui04.js` (phone layer `mobile/ui_menu_land.js`), `bn_qa04.js` | Wardrobe on phones |

## Fishing audit fixes, batch 1 (2026-11-30, test builds only, not published)
From the Claude + Codex fishing audit (`docs/reviews/codex/2026-11-30_fishing_audit_comparison.md`), approved by the director with option A + D for Fighter's Grip. Bugs qc 310 to 323.
| Fix | Where |
|---|---|
| Rods page shows each attachment in its own slot after a slot is cleared (`rodSlots`, stored positions) | `d3_update.js` `rodSlots`, `renderRods` |
| Abyssal Spire never pays fewer Scales than no rod (`catchScales`: base rounded, only the rod's extra part is a chance) | `c_logic.js` `catchScales`, `landFishCore` |
| A sparkling hotspot's shiny promise is spent when a catch is hooked, not when it is rolled; the Weigh-in rivals never touch the live hotspot | `n_play.js` `rollFishCore`, `c_logic.js` `hookIt`, `bk_events036.js` weigh setup |
| Hotspot oddities and hats count for the hotspot feats | `c_logic.js` `finishCatch` |
| Second Hook twins the main catch, also when a predator brought prey | `ch_voyage.js` landFish step (`G.lastEntry`) |
| Catch card badges show the real multipliers (Leviathan, Trophy King, Haggler); Heavy Waters hybrids no longer called "its own size" | `c_logic.js` `landFishCore` |
| Personal record compares the weight as the Fish Log stores it | `c_logic.js` `landFishCore` |
| A challenge reached in its last second pays the win (`chalExpire`) | `bk_events036.js` |
| Market Rush is a true +30% of the whole sale multiplier (`marketRush`, re-entry guard); `bonus()` lost its unused `upto` argument | `bk_events036.js`, `c_logic.js` `bonus` |
| Feats group bonus cache follows the loaded save | `bs_rules05.js` `featCatBonus` |
| Feat check, save and redraw run after every landFish step (Path XP, Catch Surge, Second Hook twins saved with the catch) | `c_logic.js` `landFish` |
| Fighter’s Grip and Grappler cards say what the new fight does: "Runs take less line while you ease off (not the opening surge)" (option A; wording tightened after the Codex review) | `d3_update.js` `ATTS`, `b_data.js` `PERKS.grappler`, `BK2.grip` |
| Grappler at full rank: legendary and mythic opening surges 30% shorter in the new fight (option D) | `c2_fightfeel.js` `ffInit` |
| Regression tests: the hotspot promise test updated; new tests for F06, B3, B5/B4/F21 and F03/B9/G1/F13 | `bn_qa04.js` |
| The bug log accepts `codex` as finder and `codex_review` as where found | `build.ps1` |

## Patch notes reader on PC and the test notes card (2026-11-30, test builds 2026.11.30-2144)
| Change | Where |
|---|---|
| Sections stay in their written order (long ones were moved to the end); one full-width card per topic with two columns of lines; in the test notes the cards are titled by topic only and every earlier test build folds into one closed section (qc 327) | `pc/ui_settings_notes.js` |
| The test notes card waits until the player is free however long it takes (it gave up after 30 s; qc 328) | `bt_testnotes.js` |

## Patch notes: one organized format on every device, old entries included (2026-11-30, test builds 2026.11.30-2157)
| Change | Where |
|---|---|
| One shared organizer for every device: `notesGroups` (topic cards in written order; headless lists grouped by device prefix, device cards last) and `patchHTML(p,{noHead})` (cards, and in the test notes topic titles plus one closed "Earlier test builds" section) | `d3_update.js` |
| Shared card styles for phones (`.pn-head`, `.pn-grid`, `.pn-sec`, `.pn-older`, `.pn-in`) | `z_stats.js` |
| PC: its own re-sorting removed (the `patchHTML` wrap in `ui_patch_card.js`, the "wide to the end" moves in `ui_patch_reader.js` and `ui_settings_notes.js`, the dead `.pnr-grid` rules in `ui_header_narrow.js`); PC only widens the cards and flows lines into two columns; the test notes pop-up is titled "New in this test build" | `pc/` |
| Phones held sideways flow long topic cards into two columns | `mobile/settings08.js` |
| Every older entry with more than 4 lines and no headings got topic headings (38 in all; no wording changed) | `d3_update.js` PATCHES, `mobile/notes_release.js` |

## Fishing audit fixes, batch 2, and faster checks (2026-11-30, test builds)
| Change | Where |
|---|---|
| Kept Paths work only from their fork's level after setting sail (`pathActive`; feats still count chosen Paths) | `cg_paths.js`, `r_rest.js` |
| Unlocking a water mid-cast or mid-fight no longer moves you; rods, attachments and presets can't change while a fish is on (`rodBusy`) | `e_ui.js`, `d3_update.js`, `bz_rods06.js` |
| A perfect hook's rest lasts 1.5 s of real time, no swim either | `c2_fightfeel.js` |
| A swallowed fish taking the 25th catch carries the Lucky Charm guarantee to the next catch (`S.stats.luckyOwed`, cleared by a rare catch, also in rest mode) | `c_logic.js`, `r_rest.js` |
| Checks: QUICK by default (picked from the changed files), `-Full` before a huge test patch or a live release; the suite runs once per build family and the extra sizes and saves run only the screen tests (`QA_LOGIC`, `layoutOnly`, `&qalayout`); the content check jumps animations to their end (`qaSettle`); 0.45 s instead of 1.5 s after a game copy loads; the Boardwalk test no longer redraws 2,400 times; the reports list every test's and the content check's times | `tools/sweep_all.ps1`, `tools/sweep.html`, `bn_qa04.js`, skills |

## Fishing audit fixes, batch 3 (2026-11-30, test builds)
| Change | Where |
|---|---|
| No bait change from the bite to the landing (`lineBusy`, shared with the rod guard); waiting with the line out still allows it | `d3_update.js`, `e_ui.js` |
| One per-fish fight reset (`ffFishReset`): a swallowing predator starts its own fight (no old move, cue, pull window, opening surge or used Second winds) and its stats count from its first update | `c2_fightfeel.js`, `n_play.js` |
| Another water's odds (hunts) read from that water with a middle cast and no Second Bite boost from here | `c_logic.js` `catchOdds` |
| Measured, unchanged: full-aquarium bonus cost about 0.1 ms of a 2.85 ms fight frame | (audit B10) |

## Overnight environment batch (2026-12-01, test builds)
Director: "Get to work, excited to see the progress tomorrow" (brief, ChatGPT's review and the performance requirement: `docs/reviews/overnight_*`; night log: `docs/reviews/overnight_maps_2026-12-01.md`).
| Piece | Defined in | Rule |
|---|---|---|
| Willow from cached layers: a still layer + 12 curtain canvases, one repainted per frame on a light change; sway by skewing each curtain from its top; reflection flipped, half height | `f3_foliage.js` (`V3WIL`, `v3willowGeo`, `v3willowPaint`, `v3willow`) | the thumbnail swap in `cd_efficiency.js` saves and restores `V3WIL.geo`; `willowRepaintS` removed |
| Shared crest buffer and streak sprites | `f_v3scene.js` (`V3CREST`, `v3crestFill`, `v3streak`) | Deep, Shelf and Reef reuse one Float32Array instead of new arrays each frame; streaks cached by size and colour, cleared above 24 |
| Rain stamped from one cached sprite per band | `d_draw.js` (`RAIN_SPR`) | screen-wide thin-stroke paths were the graphics card's main cost in rain |
| Sun and moon reflection column | `f2_areas.js` `v3glitter` | one function for the 17 waters that call it; colour from `P.glow`, silver for the moon |
| Storm and rain sky | `f_v3scene.js` `v3Scene` | sun/moon visibility `clamp(1-gloom*1.25)`; drifting clouds mix toward grey with gloom |
| Aurora curtains | `ap_weather033.js` `wx3Sky` | one filled curtain per ribbon + 34 faint rays into the same half-resolution canvas (was ~240 strips with save/restore each) |
| `hfSink(x,P,wl,x0,x1,y1)` | `cv_homefmt.js` | covers supports under a home with the water's own colour at each depth; supports stop at `y1` (wl+H*.15) so the water carries on below them; used by Saltmarsh, Ember, Corporate and the Maplewoods trunk |
| Per-water art | `w_river.js` (bridge approaches, vaults, cutwaters), `cw_skiff.js` (push pole, hull), `w_keys.js` (highway past the edges, ragged seagrass), `w_amazon.js` (`AMZ_FALL` waterfall), `w_frost.js` (mountains), `cw_homes.js` (Frostbite ice edge, Starfall flagstones, Buffet cracker deck), `w_starfall.js` (`ISL` islands), `w_olympus.js` (mountain, cloud banks, sunbeams), `cw_temple.js` (cloud base), `w_ember.js` (volcano), `w_deep.js` (cloud masses), `cw_castaway.js` (barrel raft), `w_buffet.js` (potato and gravy), `w_farm.js` (sunflowers), `w_nile.js` (pyramids), `cn_waterart.js` (Nile water colour, a Feel call), `w_circuit.js` (rippling grid, neon reflections), `w_maple.js` (beam collar, braces), `cw_bungalow.js` (sandbar inside the home picture) | the home picture is cut at `HF.pw()*1.14`: anything a home draws must stay inside it |
| Performance | `w_deep.js`, `w_shelf.js` | Deep's rain sheets stamped; roller outlines at 16 px steps (Deep clear 8.6 -> 7.7 ms, rain 18 -> 11 ms on the 1.5x pane canvas) |
| Second round (same night) | `cn_waterart.js` `waCow(c,x,y,s,P,sheep,graze)` (cows and sheep with readable anatomy; `graze` lowers the head), `w_farm.js` (bigger, some grazing), `w_pond.js` (the deer: chest and rump, jointed legs, neck, head with snout, ears and antlers), `cw_sportfisher.js` (shadow, waterline, foam along the hull), `w_corporate.js` (reflection broken by moving ripple bands), `cw_saltshack.js` (stouter piles ending at wl+H*.08, a deck beam on the pile caps) | `waCow` has one caller (`w_farm.js`) |

## Architecture overhaul, phase 2: Stonebrook (2026-12-01, director's architecture note; test builds only, waiting for his verdict)
| Piece | Defined in | Shows up in |
|---|---|---|
| `riverBridge(x,P,hz,cnv)`, `RV_BR` | `w_river.js` | Stonebrook's stone road bridge, drawn into the cached land after the water: feet at `hz+rvH*.028` so the river shows upstream through the arches; arches first (3 semicircles between 2 cutwater piers), spandrel, cornice, solid parapet, ramps to banks with end posts, an upstream bank behind; its own strip reflection. Replaces the old bridge block in `land` |
| `riverMillWorks(x,P,hz)` | `cc_river06.js` | the waterwheel's still parts in the cached land: stone wheel pit, bearing post, flume on trestle legs to a sluice gate; `riverWheel` (per frame) keeps only the wheel and the water |
| `MH` (mill house) | `cw_millhouse.js`, its entry in `cw_homes.js` | one stone building on a stone quay: 1.45 angler heights to the eaves, door and windows sized to the angler, a race arch with depth, steps inside the home picture's edge, stone fading under the water by `destination-out`; no `BH.piles`, no grass patch; every part takes its frame from the paint context |
| `hfRings(...,fl)` and a home's `flow` | `cv_homefmt.js` | ripples run with the water; Stonebrook `flow:-1` (every other home unchanged) |
| Current lines | `w_river.js` `live` | left out of the bridge's area |

## Architecture overhaul, phases 3 and 4, first round (2026-12-01; test builds only)
| Piece | Defined in | Shows up in |
|---|---|---|
| `hfFinish(o,id,sp)`, `HF_CLEAR` | `cv_homefmt.js`, called at the end of `hfMake.paint` | every format home: under the water line everything takes the water colour and fades within the depth that water shows (per water), then the home's reflection (strips, each flipped); floating homes get it in `c.refl`, drawn behind them each frame against the bob; Starfall and Olympus `under:false`. The unused live `hfReflect` is removed |
| `HK.supports(o,col,kind,n,xsIn)` | `cw_homekit.js` | posts placed by the home under what they carry, on a beam under the deck; used by Willow Pond, Coral, Animal Farm (Amazon's stilts likewise in `cw_palafito.js`) |
| Building fixes | `cw_pondhouse.js` (boat bay frame), `cw_bungalow.js` (taller walls, thatch capped by wall height and width), `cw_barn.js`, `cw_saltshack.js` (wider), `cw_reedboat.js` (curved keel), `cw_sportfisher.js` (raked transom, chine, sloped rub rail), `cw_homes.js` (Frostbite shelf edge) | those homes |
| The standard | `docs/reviews/building_standard.md` | every later group |
| Round 2 | `w_maple.js` (deck posts under what they carry with bracing; `hfFinish` on the treehouse picture, `HF_CLEAR.blossom`), `cw_temple.js` `TP.podium` (Olympus on a marble terrace), `cw_homes.js` (Circuit thruster housings and beams; Buffet wafer posts by `xsIn`), `tools/sweep_all.ps1` (a scene file name maps to its water id: `w_maple.js` is `blossom`) | those waters |
| iPhone feedback | `cv_homefmt.js` (`HF.sc` = `anglerSc()`: homes sized for the angler actually drawn on phones; PC unchanged), `cw_millhouse.js` (windows clear of the door, one or none on a narrow wall), `w_river.js` (fly fisher further out, a continuous cast; distance haze in the arches) | every home on phones; Stonebrook |
| Round 3 | `cw_observatory.js` (Starfall: a lumpy underside, a soil cap), `cw_homes.js` `rkShore` (the Rockies bank as a rounded shoulder), `cw_bathhouse.js` (Ember basalt columns varied, a timber sill), `cw_officebox.js` (Corporate concrete pier: three columns, an edge beam, bracing), `cw_trawler.js` (sheer, counter stern, strake), `cw_skiff.js` (rocker, raked transom); `hfSink` removed (the shared `hfFinish` does it) | those homes |
| Willow Pond | `f_v3scene.js` (`V3CACHE.P`, the light a scenery picture was painted in; `V3NEWSCENE` steps), `f3_foliage.js` (the willow paints with the scenery's light and fades with it; greens from the scene's own foliage; root buttresses, a grassy bank, a solid fork) | Willow Pond |
| Willow Pond boathouse | `cw_pondhouse.js` `PH.block` (the siding stops at the floor; corner piles and a sill beam below) | Willow Pond |
| The last buildings | `cv_homefmt.js` (`HF.wl(dockY,id)` with a home's own freeboard `fb`; `c.wl`), `cw_homes.js` (the Nile `fb:.042`), `d_draw.js` (the fight gauge keeps the shared height), `w_maple.js` (`MLH.ch()`: a cabin sized to the angler, capped by the screen height; a door the angler's height) | the Nile, Maplewoods |

## Speed pass (2026-12-01, after the building work; test builds only)
| Piece | Defined in | Shows up in |
|---|---|---|
| `DEEP_SKY`, `deepMass` | `w_deep.js` `sky` | the four storm-cloud bands are painted once per light into wide strips and slid into place each frame; the lightning tops stay live. Measured on the PC pane at 2835x1270: Midnight Deep mean frame gap 12.4 -> 10.0 ms; combinations slower than 120 FPS 77 -> 69 of 440 (mean gap 6.62 -> 6.39 ms) |
| Speed step 2 | `w_reef.js` `REEF_CA`, `w_shelf.js` `SHELF_SW`, `av_sea034.js` `M34CH` | Coral's light web, Brine Shelf's swell and the storm chop are each drawn into a picture of their own at most 50-60 times a second and copied once a frame. Pane at 2835x1270: combinations slower than 120 FPS 69 -> 53 of 440 (77 before the speed work), mean gap 6.15 ms; Coral 8.3 -> 6.1 ms, Brine Shelf 9.5 -> 6.7 ms, Midnight Deep 12.4 -> 10.0 ms |
| Speed step 3 and storm clouds | `w_deep.js` `DEEP_SW` (the rollers), `w_coast.js` `COAST_SW` (the swells), `ap_weather033.js` (the aurora up to 60 a second on high graphics; low storm clouds nearly solid), `f_v3scene.js` (fair-weather clouds and their star mask fade out by the rain or storm amount), `w_deep.js` `noClouds` | slow combinations 53 -> 46 of 440 on the pane; Midnight Deep 10.0 -> 6.6 ms, Saltmarsh 9.0 -> 6.2 ms |

## Test build 2026-12-01 · Starfall Lake and weather (director's iPhone screenshots)
- Starfall's observatory (`src/cw_observatory.js` `SO.walls`): its own moonstone wall instead of the shared grey stone (half the usual night shade), an indigo band of gold constellations, gold pilasters, a violet plinth, a lit round window (skipped when it would touch the door), a star-blossom vine. The island: amethyst strata, glowing pink/cyan/lilac seams with halos, larger glowing crystal clusters, a cyan/violet underglow, a dark outline with a lilac inner edge, crystal-tipped chunks, luminous moss with glowing flowers (`SO.lip`); floor `#c8aef8` (`cw_homes.js`).
- Every Starfall crystal glows (`w_starfall.js`): horizon spires get a halo baked into the stored scenery; island-top and corner crystals glow stronger.
- `WX_RAINLOOK` (`d_draw.js`): only The Buffet keeps sprinkles; Starfall and Olympus get plain rain (qc 349).
- Circuit Lake's 31-second screen glitch removed (`w_circuit.js`); lightning (`G.flash`) lights the sky to the horizon at .32 instead of the whole screen at .45 (qc 350).
- Saltmarsh's lobster shack (`SS.geo`, `cw_saltshack.js`): when the deck caps its width, its walls come down to keep it at least 1.3 times as wide as tall (phones; PC unchanged at 1.34); door about one angler height (qc 351). Checked: all 20 homes at the iPhone size.
- Starfall island outline softened (dark edge .4 alpha and thinner, lilac inner glow .14) after the director: "The outline around the players island is too obvious".

## Test build 2026-12-01 · Fishing audit batch 4 (old and damaged saves; director: "1 then 2")
- F04 (`ch_voyage.js` voyClean): Pearl Legacy is seeded from the pearls migrate's core already converted (×0.4 before the pearl rework), never the raw count.
- F20: the voyage count is floored and capped at `VOY_MAX` = 100,000 (`b_data.js`) in migrate's core, so the start-up read gets it too; the Boon seeding is a direct sum, `voyBoonPtsUpTo(T)`, equal to the old loop.
- `migDone(v)` (`c_logic.js`): a step's marker counts as done only as 1 or "1" (pearlMig, boonMig, passMig); the Tide Pass catch-up skips a tier already recorded.
- Proven: QA test "an old save keeps the right Pearl Legacy ... (fishing audit F04, F20)"; saveprobe: current saves identical, old pre-rework saves differ only by Pearl Legacy and the coins it drives. Codex CRITICAL, three rounds: `docs/reviews/codex/2026-12-01_fishing-batch4.md`.

## Test build 2026-12-01 · Code tidy, F6 follow-up 1 (director: "1"); nothing a player sees changes
- `setTab` (e_ui.js): the wrappers from bm_ui04.js and u_tackle.js folded in, in the order they ran.
- `nextGoal`: named steps `goalBase` (bj_polish036) -> `goalNoEvents` -> `goalLive` (bk_events036) -> `nextGoal` (bl_hunts04); callers of the old `_nextGoal_036` use `goalNoEvents`.
- `stageHOverride` (c_logic.js): `stageHBase` (the phone layer's own) plus value steps `stepOn('stageH', ...)`; PC's three rules are one step in `src/pc/stage_height.js` (a `//@layer pc` line in bj_polish036.js); one dead wide-PC rule removed.
- `drawJunkZ` (d8_v21.js): later files add drawers with `JUNK_ART.push`, asked newest first.
- `v3Thumb` (ar_ember033.js): its three save/restore wrappers folded in around `v3ThumbDraw`; it checks before touching the canvas.
- Wrap layers PC 149 -> 130, phones 165 -> 146. Proven with the baseline, saveprobe and direct comparisons; Codex CRITICAL two rounds: `docs/reviews/codex/2026-12-01_code-tidy-1.md`. Rollback: `rollback/before-tidy-1205`.

## Test build 2026-12-01 · Top bar twitch on phones (director's iPhone, qc 355)
- `e_ui.js` HUD refresh writes a field only when its text, title or colour changes (`tx`, `ti`, `co`); the countdowns no longer rewrite the water name, coins, level, cooler and buffs each second.
- `mobile/header08.js`: the step-aside check runs only when the bar's content changes or a chip resizes (ResizeObserver), not every half second.
- The cooler separator is `COOLER_SEP` (`c_logic.js`, phones set "/" in `mobile/ui_cooler_count.js`); its MutationObserver is gone (watchers 14 -> 13 on phones).

## Test build 2026-12-01 · Android slowdown investigation (Cam, qc 357)
- Not reproducible on the PC: Android build at 956x440 and a Pixel-like density, 2-minute idle and reeling runs, a full game day, a simulated slow phone with the adaptive resolution: frame work, memory, DOM and canvas counts stayed flat; no growing timers, listeners or animation loops.
- `z_stats.js` performance recorder (test builds only, Tester tools): 3 minutes of 10-second rows (fps, frame gap avg/95%, game work avg/max, input delay avg/max, long stalls, memory, resolution, water, weather, share of fighting); `e_ui.js` frame measures its own work while it runs.
- Drawing-cost counter (`z_stats.js` `PAINTCOST`, Tester tools; director: "please do 1"): painted area per frame on the main picture, charged to the drawing function for paints over 2% of the screen. First readings on the Android build (screens painted per frame): calm waters 4 to 5 (scenery picture, stored land, vignette about 1 each), Starfall night 7.6, Saltmarsh rain 10.5 (weather sky 2.5, weather water 2.0), Midnight Deep storm 17.8 (storm sky 4.4, weather sky 2.7, weather water 2.5, chop 1.9). Storms and rain cost 2 to 4 times a calm water.

## Test build 2026-12-02 · Drawing-cost counter made honest (step 2 of the phone pass)
- The counter overstated: an oval was charged as a full square (a flat cloud about three times its box) and pictures were charged in full even where they lie off the screen (Midnight Deep's storm strips are 1.7 screens wide and slide). `z_stats.js` now charges each oval its own box and only the part of any paint that lands on the screen.
- Honest readings, Android build: most waters 3 to 4.5 screens a frame, Starfall 5.9, Midnight Deep 5.3; Saltmarsh rain 6.1, Starfall aurora 6.2, Midnight Deep storm 9.6 (weather water 2.3 of it, where one path holds every rain ring: its box overstates thin strokes). Normal for a 2D canvas game.
- Step 2 as planned (merge the screen tints on phones) has nothing to do: phones already blend the storm or rain tint and the vignette into one stored picture (`mobile/perf07.js`). A trial merge was built, measured as no change and removed.
- 4-minute soak on the Android build at 956x440 (a catch every 1.5 s, a water change every 30 s): memory 23 to 43 MB with no trend, page elements flat (about 673), frame work flat, no new errors. Canvases made: about 2 a catch, freed by the browser; the home's stored picture repaints about 24 times through each dusk and dawn (its lights fading in steps), about 1 ms each on the PC. No growth found; Cam's slowdown still needs his recording.

## Test build 2026-12-02 · Rain on phones back to drawn paths (qc 358)
- Nine builds compared at phone size, 2026-11-24 to now (`docs/reviews/perf_compare_2026-12-02.md`): calm weather unchanged; rain and storms about twice the processor work since the overnight batch of 2026-12-01, where each rain drop became its own stamped picture.
- `d_draw.js`: with `PLAT.rainPaths()` (new in `a3_plat.js`, false by default; phones true in `mobile/perf_round6.js`) the rain streaks are batched strokes with round ends, two per depth band (short and long drops); one pass over the drops serves both; PC keeps the stamped pictures. Rainy frames about half the processor work on the Android build; pictures identical (mean difference 0.04 to 0.06 of 255). PC proven untouched: `baseline.ps1 -Check -Untouched pc` on a fresh before-set (mid, heavy: 809 pictures match; the agreed set put back afterwards) and PC rain pictures against the build before (largest difference 1 of 255). Codex critical, two rounds (`docs/reviews/codex/2026-12-02_rain-paths.md`).

## Test build 2026-12-02 · Cam's recording and two start-up errors (qc 356, 359)
- Cam's 3-minute recording (Pixel, Willow Pond, fog then rain then storm): memory flat at 22 MB, input delay 3 to 5 ms on average and not climbing, the game's own work 3 to 4 ms a frame; 54 to 57 frames a second in fog, 45 to 51 in rain and storms, 42 to 48 in a storm while fighting; lowering the sharpness from 2 to 1.3 barely helped. The slowdown follows the weather and fights, not playing time; the remaining time is outside the game's code. Live switches for Cam were proposed and declined by the director.
- `bm_ui04.js`: the Aquarium / Fish Log chip's first update runs after loading (it read the Pearl Shop before it existed, qc 356); the touch-screen hover remover skips style sheets from another site: the only one is the Google Fonts sheet, font definitions only, whose rules cannot be read (qc 359; Codex standard, one point checked and kept).
