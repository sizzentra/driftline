# Overnight batch: maps, buildings, weather, sun and moon, living things (collecting, 2026-12-01)

**Status:** collecting the director's (and ChatGPT's) notes. Nothing is built until the director gives the go.

**The director's brief (2026-12-01):** "I'm going to have a ton of stuff headed your way involving weather, sun and moon, animals/live things, and all maps, and buildings. Prepare to store this information for a long overnight batch requiring a ton of effort with a huge focus on maintaining the style of the game, and polish. Chat gpt is sending you what needs to be improved."

**Rules in force for this batch (CLAUDE.md, new-water skill):**
- The ideas come from the director and the team; anything a note leaves open is a Feel call, flagged, not invented.
- The game's one drawn style ("Glow Diorama"), 2D side view, nothing floats, attachments from the real outline; character over realism; the Rockies is a quality reference, never a template.
- Done water by water, each with its own pictures (dawn, day, dusk, night, weather; PC and phone; fishing and resting) and checks (`tools/sweep_all.ps1 -Only gate,maps` per water), then published together; the full sweep before the huge test patch goes out.
- Every look change also goes into the Driftline Design System.
- Starting pictures: `tools/shots/maps_all.png` (all 20 waters, day, PC), `tools/shots/homes_all.png` (every building, fishing and resting).

**The director's expectation (2026-12-01):** "I'm going to expect all changes to be done overnight, and published to test builds. working on all platforms with little to no errors." So: every note built in the one night, then the full sweep (`tools/sweep_all.ps1 -Full`, all saves and sizes, PC, iPhone and Android builds), a Codex review of the code changes, and one publish to the test builds with clear notes; the morning report says what was done per water, with pictures, and anything left open.

## Notes received (word for word, newest last)

1. **ChatGPT's complete environment review** (2026-12-01): stored word for word in `docs/reviews/overnight_note1_chatgpt.md` (Parts 1 to 10: buildings and platforms, depth and repetition, all 20 maps, sun / moon / lighting, water, storms / fog / aurora, wildlife, performance, day and night transitions, priorities, how Claude and Codex handle it).
2. **Performance requirement** (2026-12-01): stored word for word in `docs/reviews/overnight_note2_performance.md` (PC 120 FPS, phones a stable 60 FPS, every map, time of day, weather and transition, during active fishing; long sessions; a repeatable test process and an environment performance dashboard; real Android and iOS devices; Codex reviews every major rendering change). **The director: "This the last message." All notes are in.**

---
## Claude's prep backlog (2026-12-01, before the notes arrive; my own observations, to be merged with the director's and ChatGPT's notes, which win)

### Reference pictures (all 20 waters, PC 1920×1080)
- Day: `tools/shots/maps_all.png`. Night: `tools/shots/maps_night.png`. Rain: `tools/shots/maps_rain.png` (the clock wandered to night on some while hunting for rain). Buildings close up, fishing and resting: `tools/shots/homes_all.png`.
- Make the same sheets again at the end of the night (and dawn and dusk, and storm, snow on Frostbite) for the before/after page.

### Where things live in the code
| System | Owner |
|---|---|
| Sky colors by time of day (day, dusk, night palettes), sun and moon disc (`v3moon`), stars, the shared soft clouds | `f_v3scene.js` |
| Sun position over the day (`wx3sun`), weather in the sky (aurora, rainbow, blood moon, gilded rays: `wx3Sky`) and on the water (`wx3Water`); each water adds them with `wx3SkyLayer(id)` / `wx3WaterLayer(id)` | `ap_weather033.js` |
| Rain (three depths, along its fall), dock splashes, rain gloom | `d_draw.js` |
| Which weather each water allows (`WX_ONLY`, `WX_NOT`, `wxFits`) | `b_data.js` |
| Overcast sky | `ap_weather033.js` |
| Each water's scene, every piece in drawing order (`V3SCENES.<id>`: back, skyBack, land, live, front...), its building (`HOMEF` / `hfMake`), its life | `w_<id>.js` (20 files, about 350 KB) |
| Night and dusk color mixing for the newer waters (`later()`) | `cn_waterart.js` |
| Starfall's sky (planets, islands) | `at_starfall033.js`, `w_starfall.js` |
| Each water's required moving things and night life, checked by `__mapQC` | `MAP_STD` in `bn_qa04.js` |
| Themes (place, palette, belongs / doesn't belong) | `docs/MAP_THEMES.md`; the standard: `docs/MAP_STANDARD.md`; per water: `docs/reviews/<id>.md` |

### Across many waters (my read of the sheets)
1. **Sun and moon are the same everywhere:** one small pale disc and one small crescent in the same place on every water, day after day. No sense of size, glow or place.
2. **The same two thin clouds** sit in the same spot on every water.
3. **Nights are too dark** on several waters, almost unreadable at phone brightness: Maplewoods, Amazon, Midnight Deep, Hollow Trench, The Buffet, Brine Shelf. Few lights after dark on the newer waters (windows, lanterns, the building's own glow).
4. **Rain:** some waters don't go overcast (The Buffet stays bright and sunny), and a pale sun disc shows through the rain on several.
5. **Empty lower halves:** many waters are big plain water below the horizon with little in it.
6. **Buildings sit small at the far left**, and some read weakly against their surroundings.
7. **Living things are small or hard to see** at full-screen size on several waters (checked by `MAP_STD`, but present is not the same as visible).

### Per water (my notes; known gaps from `docs/reviews/<id>.md` marked *known*)
| # | Water | File | Day | Night / weather | Building |
|---|---|---|---|---|---|
| 1 | Willow Pond | w_pond.js | Strong | Dark but readable | Red boathouse, strong |
| 2 | Stonebrook River | w_river.js | Strong | OK | Stone mill, strong |
| 3 | Maplewoods | w_maple.js | Strong autumn character | Too dark, the trees vanish | Treehouse, good |
| 4 | Saltmarsh Coast | w_coast.js | Strong | Good (lighthouse) | Grey shack on stilts, fine |
| 5 | Frostbite Lake | w_frost.js | Mountains are faceted triangles (*known*) | Aurora good | Small red shed, weak |
| 6 | Canadian Rockies | w_rockies.js | The quality reference | Good | Cabin, strong |
| 7 | Coral Shallows | w_reef.js | Good | OK | Tiki hut, good |
| 8 | Florida Keys | w_keys.js | Bridge thin, lots of plain water | OK | Boat, small |
| 9 | Brine Shelf | w_shelf.js | Mostly empty sea | Too dark | Trawler, fine |
| 10 | Amazon Rainforest | w_amazon.js | Jungle wall in flat stripes (*known*), flat green water | Too dark | Stilt hut, good |
| 11 | Midnight Deep | w_deep.js | Storm look always (by design) | Nearly black | Trawler, fine |
| 12 | Hollow Trench | w_trench.js | Dark, sparse | Nearly black | Shack with sail, small, weak |
| 13 | Ember Springs | w_ember.js | Zig-zag islands, faceted volcano (*known*) | Good glow | Dark on a dark pier |
| 14 | Starfall Lake | w_starfall.js | Strong | Strong | Observatory, good |
| 15 | Animal Farm | w_farm.js | Flat green | OK | Barn repeats the barn behind it |
| 16 | The Buffet | w_buffet.js | Busy, all brown | Dark; rain not overcast | Gingerbread house, good |
| 17 | Corporate Pond | w_corporate.js | Grey on grey, low contrast | Lights OK | Bare glass shelter, weak |
| 18 | The Nile | w_nile.js | Good | OK | Reed boat, good |
| 19 | Circuit Lake | w_circuit.js | Neon city good | Good | The "10" donut building reads oddly |
| 20 | Mount Olympus | w_olympus.js | Washed out and pale | OK | Temple on a cloud, fine |

### How the night will run (unless the director says otherwise)
1. Rollback tag `rollback/before-overnight-maps` first; the uncommitted character work is set aside for builds and publishes as before (scratchpad `character-work-backup`), and put back afterwards.
2. Shared systems first (sun and moon, clouds, night brightness, rain overcast), because every water uses them; then water by water in the notes' order, each: change, pictures (dawn, day, dusk, night, rain; PC 1920×1080 and iPhone 956×440; fishing and resting), `tools/sweep_all.ps1 -Only gate,maps` for that water, its `docs/reviews/<id>.md` updated.
3. Every change keeps the game's style: the same drawn shapes, glow, rim light and palette families; no new art style; nothing floats; buildings placed from their real outline.
4. Codex reviews the code changes (CRITICAL for the shared systems: performance and every water).
5. The full sweep (`-Full`), then one publish to the test builds with clear notes, the Design System updated, CHANGE_LOG, qc rows for bugs found, and a morning page with before/after pictures per water.

---
## Night log (2026-12-01, started after the director's go: "Get to work")
- Rollback tag `rollback/before-overnight-maps`. Character work set aside for the night (copies in `C:\Users\sizze\Driftline-charwork-backup\` and the scratchpad `character-work-backup`; `bn_qa04.now.js` is the version with the character tests); `src/` matches HEAD for those five files. Put back at the end.
- **Performance test built:** `window.__envPerf({n, dpr, ids, name})` in `bn_qa04.js` (test builds). Every water × Clear at dawn, day, dusk, night + each weather it allows (at its time of day), idle and fighting; warms until the scenery picture is built (those frames = rebuild cost), then times n frames, each waited for the graphics card (`getImageData` readback; without it the card catches up in bursts and shows as false spikes); counts one frame's canvas calls. Results: `tools/shots/envperf_<name>.json`. Run in the pane at 1920×1080 (other game tabs closed: a second game tab caused false spikes).
- Baseline without the readback (mean only valid): overall mean 5.3 ms a frame on PC at canvas 2829×1431; slowest Midnight Deep 11.7 ms, Brine Shelf 8.1, Coral 7.9, Saltmarsh 7.4; fastest Nile 3.0, Olympus 3.2, Buffet 3.2.
- **Codex performance audit** (369 s, 149,815 tokens): `docs/reviews/codex/` (the audit json) and the run text in the session notes; 14 points (P01 a light change records the whole scenery in one frame; P02 Deep and Shelf resample the same wave crests in several passes; P03 Coral computes four times the caustic points it needs; P04 Rockies rebuilds thousands of fixed forest shapes on a light change; P05 the aurora changes canvas state for every strip; P06 Rockies dam caches new canvases on light changes; P07 the land crossfade composites two full-size canvases; P08 fog recreates gradients as it moves; P09 storm chop recomputes fixed seeds; P10 clouds rebuild fixed shapes; P11 the cargo ship is drawn off screen; P12 rainbow reflection rows fully masked; P13 lily pads rebuilt every frame; P14 rain segments off screen).
- **Willow rebuilt (P0):** `f3_foliage.js` new `v3willowGeo / v3willowPaint / v3willow`: a larger, asymmetric tree (thick flared trunk, seven limbs that reach out then bend, uneven crown, curtains of different lengths with gaps, some to the water, dark still inner strands); drawn once per light level into a still layer + up to 12 curtain layers (one layer repainted a frame on a light change), each curtain swayed by a skew from its top, outer ones lagging, more in rain and storms. `cd_efficiency.js` thumb swap keeps `V3WIL.geo`; `PLAT.willowRepaintS` removed (no more repaints). Saved in the scratchpad `overnight_new/` while the old one is measured for the "before".

### 01:30 to 02:05
- Performance: Midnight Deep's own rain stamped from cached pictures (rain 18.0 -> 11.2 ms on the 1.5x pane canvas); Deep and Brine Shelf roller outlines at 16 px steps instead of 10 (Deep clear 8.6 -> 7.7 ms, under the 120 FPS line). Pond rain 5.2 ms.
- Willow: checked in pictures (fine once settled; the curtains repaint one per frame after a light change, so a picture right after a jump looks stale); added its reflection (half height, faint, clipped to the water).
- Stonebrook bridge: sloping stone approaches with parapets down to both banks, shaded vaults, pointed cutwaters at every pier, shade on the water under each arch, current breaking white at the piers.
- Keys: the "dangling yellow object" was the skiff's 2-pixel push pole reaching a third of the screen down; now a real staked push pole (thick, cap, lit side, wet band, ring, short fading part under the shallows, sagging rope). The highway runs past both screen edges (cars too), beam under the deck follows the hump. Seagrass beds ragged. Skiff hull: chine highlight, shaded flare, darker forefoot, shadow on the flats, waterline, bow wave.
- Shared: sun and moon reflection column on every water (v3glitter rewritten: soft column, 24 shimmering dashes, longer and warmer when low, silver for the moon). Storm and rain: the sun fades out (vis 1-gloom*1.25), the drifting clouds turn grey. Aurora: soft folded curtains (one shape per ribbon plus faint rays) instead of ~240 hard strips (also Codex P05).
- Starfall: background islands each with their own lean and depth, two far hazy ones (one with a ruin), faint reflections; home deck is flagstones of the island's rock (was a white slab).
- Frostbite: far hazy range; main ridgelines with shoulders and notches, every summit different; ragged snowlines; gully glaciers taper and fade (were white slabs); ice shelf's underwater part shorter with a broken edge; a slab broken off beside it.
- Amazon: waterfall rebuilt (wet rock face, three fanning streams with wavy sides curving over the lip, dark gaps, spray veil, dark plunge pool with uneven foam); live streaks fall inside the streams.
- Test hook note: __setPhase forces Clear and __setWeather jumps the clock; for pictures use an in-page __at(phase, weather) that also waits for wxAmt()>.97.
- Quick check (build 0144): 20 checks, 0 failed.

### 02:05 to 02:25
- Maplewoods: beam collar bolted round the trunk and braces at both ends; the trunk's underwater part uses the water's own colours (it showed as a pale box).
- Olympus: craggy mountain (jagged silhouette, shaded east face with its own ridge, rock spurs, cliff bands, snow with a ragged edge), cloud banks drawn as one shape per row (they had read as pebbles), three slow sunbeams, the temple stands on a cloud bank of three layers of billows.
- Supports: new shared `hfSink` (water-matched colours by depth); Saltmarsh piles, Ember columns and Corporate posts stop at wl+H*.15 and fade (they ran solid to the bottom of the screen); Coral sandbar kept inside the home picture (it was cut in a straight line).
- Nile: three different pyramids (great one with courses and capstone, a hazier one, a small stepped one), silty green water (Feel call), boat flatter with shorter horns, its shadow and waterline.
- Ember: rugged volcano with a broken shoulder, ridges, winding lava that pools, glow on the rock.
- Midnight Deep: storm clouds as overlapping masses (no more stripes).
- Buffet: lumpy mashed potato with swirls, gravy pooled and dripping; a cracker deck on wafer posts.
- Animal Farm: four sunflowers of different heights, sizes, leans and facing, with leaves.
- Circuit: the grid ripples and breaks into pieces, bends gently; neon reflections under the towers.
- Hollow Trench: the raft floats on barrels lying in the water under a lashed frame (they were stacked upright).
- Keys: a soft deeper channel through the flats.
- Home lights come on one after another at dusk (each has its own small delay).
- Codex: round 1 (8 points, all fixed), round 2 (4 bugs fixed, 1 suggestion done, 3 suggestions left open with reasons): `docs/reviews/codex/2026-12-01_overnight-environment.md`.
- Performance "after" (PC 1920x1080 pane, canvas 2829x1431): mean frame gap 7.06 -> 6.07 ms, combinations slower than 120 FPS 110 -> 67 of 440; heaviest is still Midnight Deep in rain or storm (about 15 ms on this 1.5x canvas, roughly twice the pixels of the director's 1080p screen). Phone size (956x440 in the pane): every combination at the screen's full rate, the game's own work under 0.5 ms a frame; scenery rebuilds at most 5.3 ms (Rockies), spread over frames. The pane cannot copy a phone's graphics chip: real phones still need the director's and Cam's check. Note: Codex ran on the same PC during part of the PC run, so its "dropped frames" count (967 -> 1487) is not comparable; the frame gap means are.
- Open (not done tonight): Codex audit P01 (land recording in stages; measured small now), P04/P06 (Rockies forest and dam caches), P07, P08, P09, P10, P13; Rockies, Brine Shelf, Corporate, Saltmarsh and Coral got only the support/sandbar fixes; animals were not redrawn (deer, farm animals); "water by type" and "depth and less repetition" only in the touches above.

### 02:52 published (first round)
- Full sweep on all three saves: 57 checks each, 0 failed (29 min). Gate after the last edit: passed.
- Commit 86584e5, test builds 2026.12.01-0252 on PC and both phone apps (stamps read back); live unchanged (PC 2026.11.21-2220, phones 2026.11.19-2100).
- Character work restored to the working tree afterwards (uncommitted, as before); bn_qa04.js merged: the character tests plus `__envPerf`.
- Morning page: https://claude.ai/artifact/MSEPmN37JRyVh6DdLCXXto (before/after sheets by day, night and rain; numbers; what to test).
- Second round started on the open items (animals, Rockies, Brine Shelf, Corporate, Saltmarsh), to be published once more before morning.

### 02:55 to 03:10 (second round)
- Animal Farm: cows and sheep redrawn with readable anatomy (boxy body with hip and shoulder bones, tapering legs and hooves, tail, udder, head with horns and ears, some grazing; sheep woolly with a dark face), a little bigger.
- Willow Pond: the deer redrawn (deep chest, rounded rump, jointed legs, tapering neck, snout, ears, small antlers, white tail).
- Brine Shelf: the sport-fisher's shadow, waterline and foam along the hull and off the transom.
- Corporate: the skyline's reflection broken by slow ripple bands.
- Saltmarsh: stouter piles, a heavy beam under the deck; piles end at wl+H*.08 so the banded water shows below.
- Left on purpose: the Canadian Rockies (the director's quality reference) were not reshaped tonight; ChatGPT's notes for it stay open in PLAN.

### 03:08 published (second round)
- Codex round 3: 5 fixes (deer muzzle reaches the water, sheep topknot follows the head, Keys channel banks feathered, Corporate keeps the incoming opacity, the cow keeps its own canvas state); 1 suggestion left open.
- Quick check on exactly the published tree (character work set aside): 20 checks, 0 failed.
- Commit 2fc215d, test builds 2026.12.01-0304; character work restored afterwards (uncommitted).
- Design System art page: environment rules and "animals read at a glance".
