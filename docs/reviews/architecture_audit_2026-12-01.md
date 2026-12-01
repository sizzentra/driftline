# Architecture audit (phase 1 of the director's architecture note, 2026-12-01)

The note itself is in `architecture_note_2026-12-01.md`. This audit is about the code: which shared pieces cause the faults the note lists, so that each fix lands where the fault starts. It changes nothing in the game.

## How a home is drawn (what every water shares)

- **One picture per home** (`hfPaintCache`, `cv_homefmt.js`). The home is painted once into its own canvas, from `x=-4` to `HF.pw()*1.14` and from the roof down to the bottom of the screen. It is repainted only when the light changes step. Anything a home draws past `HF.pw()*1.14` is cut off. **This is why the ground under many homes stops in a straight edge just right of the deck:** the bank cannot run on into the scene, because the picture ends there.
- **Paint order** (`hfMake`, `cw_homes.js`): each home is a list of parts. Most start with `base` (ground, supports, deck), then walls, roof, details, seat.
- **The deck** (`HK.deck`, `cw_homekit.js`): one slab from `HF.x0()` to `o.pw` at `dockY`, the same thickness (`HK.th`, `HK.fh`) on every water. Only the surface pattern changes (planks, boards, stone, cracker...). **This is the "thin deck" and the "same platform everywhere".**
- **Supports**, three kinds, picked per home:
  - `BH.piles` (`cw_basehome.js`): three posts at 50%, 70% and 92% of the deck, whatever stands above them. Under the water each one carries straight on as its own darkening bar, 16% of the screen deep. Used by Willow Pond (logs) and Stonebrook (stone).
  - `HK.supports(o,col,kind,5)`: five evenly spaced supports. Used by Coral, Animal Farm, the Buffet and Olympus. **This is the "evenly spaced posts whatever the weight".**
  - Hand-drawn in the home's own file (Saltmarsh, Ember, Corporate and others). Since the overnight batch these stop a little under the water and are covered with `hfSink`.
- **Under the water, three different treatments:** `BH.piles` has its own fade; `hfSink` paints the water's own colours over a support; some supports have neither. **This is the "same opacity everywhere, or none".** None of them depends on how clear the water is.
- **Ground**: each home draws its own patch (`MH.ground`, `PH.ground`, `rkShore`/`rkLedge`, `SO.ground`...). Each one fills from the screen's left edge to just past the deck and stops. Where the scene's own bank is somewhere else, the two never meet. **This is the "patch of grass under the house" and the "triangular wedge".**
- **The building's size** comes from `BH.cab(o,{h,ratio})`: a box sized by two numbers, its roof from `BH.roof`. That is why several homes are narrow and tall with a big roof: the box keeps to the deck's width, and the height is a multiple of it.
- **Reflections:** the scenery reflects (the mirror pass in `v3water`, which flips everything drawn above the horizon). **No home reflects:** `hfReflect` exists, but no home turns it on. A home over clear water has no reflection while the hills behind it do.
- **The player's scale:** the angler is `anglerSc()` high and stands on `dockY`. Doors, chairs and windows are sized from `H` and `W`, not from the angler, so on screens of different shapes they drift apart.

## Stonebrook's bridge (`w_river.js`, `land`)

- **The bridge stands with its feet exactly on the horizon line (`hz`).** The river behind it has no height on screen, so the old code painted a band of water above the horizon inside each arch. Seen through the arch, that band, the farmland hedges and the near bank sit in the same few pixels. **That is the "terrain cutting across the opening".** The fix is in the depth order: the bridge's feet move a little in front of the far bank (below the horizon). The river behind it then really is visible through every arch, with the far bank above it.
- **The arches are sized after the wall** (`ar=min(span*.42, ...)`). The wall is 92 pixels high and 650 wide, with three 70-pixel holes, so it reads as a wall with holes cut in it. The bridge needs to be designed around its arches: openings first, then piers, then the spandrels, the cornice and the parapet.
- **The parapet is eight 2-pixel posts and a line**, and the approaches are wedges with a curved line that overshoots the bridge's ends. That is why a stroke arcs over each end.
- **The stones are one even grid** (rows every 1.1% of H, joints every 2.2% of W).
- **The reflection comes from the mirror pass**, squashed to 72% and perfectly regular, with arches cut at the horizon. It shows the circles the note mentions.
- **Fix belongs:** in the scene file. The bridge is drawn after the water, with its own short, rippled reflection, inside the stored scenery (`land`), so it costs nothing per frame.

## Stonebrook's mill house (`cw_millhouse.js`, `cw_homes.js`)

- `MH.geo` makes the house 1.75 times as tall as it is wide (the `BH.cab` box). The roof is a quarter of the height, and the windows come from the shared kit at its standard size.
- The deck is the shared slab. Under it, the "race arch" is a black curve on the retaining wall, and `BH.piles(o,'stone')` adds three stone pillars under it that run down into the river. **That is the "black arch on a slab with posts under it".**
- The ground (`MH.ground`) ends at `o.pw+W*.03` with a vertical edge of stones.
- **Fix belongs:** in `cw_millhouse.js` and its line in `cw_homes.js` only. The house and its foundation are drawn as one masonry building standing in the river. The race arch is built into that wall with real depth. No piles, and the bank runs out of the picture's edge naturally.

## Every water (what phase 4 will need, one line each)

| Water | Supports | Ground | Main fault in code |
|---|---|---|---|
| Willow Pond | `BH.piles` log, 3 | `PH.ground` patch | Boat bay is a dark rectangle under the wall; deck on 3 posts |
| Stonebrook | `BH.piles` stone, 3 | `MH.ground` | See above (phase 2) |
| Maplewoods | own (`w_maple.js`) | trunk | Lower platform is a row of posts; house small for the tree |
| Saltmarsh | own piles + `hfSink` | `SS.ground` | Even pile grid; narrow tall `SS.geo` |
| Frostbite | ice shelf | shelf | Shelf top is one straight line from `x0` to `pw` |
| Rockies | `rkLedge` | `rkShore` wedge | Rock wedge, thin posts (reference water, never reshaped without the director) |
| Coral | `HK.supports` 5 | `RB.ground` | Even posts, no change under the water; roof bigger than the walls |
| Florida Keys | boat | — | Hull outline, motor on the transom |
| Brine Shelf | boat | — | Boxy hull outline |
| Amazon | own stilts | `AP.ground` | Many even stilts, no murk under the water |
| Midnight Deep | boat | — | Flat wheelhouse walls |
| Hollow Trench | barrels | — | Raft or dock: mixed signals |
| Ember | own columns + `hfSink` | `EB.ground` | Dark wall under a small house |
| Starfall | island (`SO.ground`) | island | Thin top on a spiky underside |
| Animal Farm | `HK.supports` fence 5 | `AB.ground` | Barn on a dock over water |
| Buffet | `HK.supports` wafer 5 | `GB.ground` | Plain posts in the chocolate |
| Corporate | own posts + `hfSink` | `CO.ground` | Thin slab on tall posts |
| The Nile | boat | — | Hull bowl-shaped |
| Circuit Lake | pad | — | No visible support or float |
| Olympus | `HK.supports` column 5 | clouds | Cloud circles in a row under a thin deck |

## Shared fixes the standard (phase 3) will want, after the director has seen Stonebrook

1. Supports placed under what they carry: corners, walls and long spans, set by the home, not by 3 or 5 even steps.
2. One way to sink a support: `hfSink`, with a depth per water (how clear the water is). `BH.piles` loses its own fade.
3. Each home's ground continues to the picture's edge as a bank that meets the water, never a vertical cut.
4. A deck thick enough for what stands on it, set by the home.
5. Homes over clear water reflect (`hfReflect` already exists; it costs one strip loop per frame, so it needs measuring).

Performance: everything above is drawn into stored pictures (the scenery's `land` and the home's `hfPaintCache`). Better shapes cost only when the light changes step, never per frame, except home reflections, which would be measured before they are turned on.
