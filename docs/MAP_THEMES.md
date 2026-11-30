# Driftline map themes

The reference for what belongs at each water: its story, place and culture, palette, materials, creatures, music and home. Anything new at a water (a home, a home part, a creature, a moment, a sound, a decoration) is checked against its entry here first.

Written 2026-11-22 at the director's request ("more details, so you have better references for when we add the new homes"; "a color palette description too, to each map"; "culture references or inspiration for what's included, even the music"). The facts come from the game itself: the Map card text and depth, the scene's own colours at day, dusk and night (`V3PAL`), the platform, what moves by day and at night (the map standard, checked by `__mapQC`), and each water's fish. The **home direction** and **home colours** are starting points for batch 5, not decisions: every home idea is approved by the director before it is drawn.

## Rules for every water
- **2D side view only:** everything is drawn as seen from the side. A roof is a roof profile, a boat is a hull outline, a deck is a plank edge with posts. Nothing is a front or top view squeezed in.
- **Glow Diorama:** rich glow lighting, crisp layered depth (far, middle, near), rim light on edges, bloom on lights, everything gently alive. Nothing floats or looks pasted on: whatever stands somewhere touches what it stands on (Starfall Lake and Circuit Lake are the two places where floating is the theme).
- **Cozy and homey, light humour.** The joke waters (Animal Farm, The Buffet, Corporate Pond, Circuit Lake) keep their gag, but the gag sits on a cozy, believable place.
- **Fishing stays the focus:** nothing covers the fishing area, and nothing busy moves right where the line and bobber are.
- **Homes (from the director's Willow Pond notes):** every home has the same format: 6 parts (light, deck, supports, rail, canopy and a seat), at least 16 colours shared by every part and taken from the water's own palette, canopies drawn in true side view (the patio umbrella is the model), everything placed on the deck (never on the rails), supports running down into the water and fading there, with a subtle flow past them (no growing and shrinking rings).
- **One water, one world:** materials, colours, creatures and sounds come from that water's place and culture. A palm tree doesn't go on Frostbite Lake; a neon sign doesn't go at Willow Pond.
- **Inspiration, never copies:** real places, crafts, art styles and music traditions are the inspiration. Nothing copies a specific film, game, song or artwork.

- **Aurora only where it fits** (director, 2026-11-30: "only weather that makes sense"): Frostbite, the Rockies, Midnight Deep and Starfall (`WX_ONLY` in b_data.js); every other water has clear weather in its slot.

## How each entry is laid out
- **On the card:** the player's description and depth, word for word.
- **Place and story:** where it is and what it feels like.
- **Culture and inspiration:** the real-world places, crafts, art and traditions it draws on.
- **Palette:** a written description; the scene's real colours (sky top → horizon, water top → deep, land, lights) at day, dusk and night; and a 16-colour starting set for its home.
- **Materials:** what things here are made of.
- **Life:** what moves by day and at night today; its fish (common · rare · legendary · mythic examples).
- **Belongs / doesn't belong.**
- **Music and ambience:** what the music takes its cues from (instruments, style, tempo) and the background sounds.
- **Home today and home direction:** today's platform and starting ideas for its format home.

---

## 1. Willow Pond
- **On the card:** "A quiet pond behind the boathouse. Gentle fish, good for learning the line." Depth 1–3 m.
- **Place and story (painted 2026-11-24):** the first water. A small storybook pond in gentle lowland meadow country in early summer: soft rolling hills, meadows and a birch grove, a great old weeping willow on the far right bank, reeds and cattails in the corners, morning mist on the far water. No mountains or pines (those belong to the Canadian Rockies). Where everyone starts: safe, warm, a little nostalgic.
- **Culture and inspiration:** summer-camp and cottage-country lakes (the Adirondacks, the Pacific Northwest, Scandinavian lake cabins); classic storybook illustration of pond life (frogs on lily pads, ducks in a line); weekend fishing with a thermos and a folding chair.
- **Palette:** soft, warm and safe. By day sky blues and cream with pine greens and honey wood; at dusk the whole scene turns rose and lilac with a peach horizon; at night deep navy with silver-blue rim light and a single warm cabin window. Accents stay small and warm (lantern gold, cabin light).
  - Day: sky `#4f86c9` → `#93bfe6` → `#f3e4ca`; water `#a8cfdf` → `#5c94aa` → `#22485c`; hills `#5f8a6c`, pines `#456f5c` / `#2c4a3e`; cabin `#6a5440`, roof `#3e302a`; leaves `#7fae5c`; rim light `#fff1c6`.
  - Dusk: sky `#20285a` → `#a4517f` → `#ffc184`; water `#f29b88` → `#7a4f86`; far peaks `#9a6a9e`; snow `#f6d6e4`; rim `#ffc08a`.
  - Night: sky `#05091a` → `#111a3c` → `#27306a`; water `#2a346c` → `#04060e`; rim `#9fb4ff`; leaf highlights `#6f80c8`.
  - **Home colours (16):** honey pine `#b98a5a`, weathered pine `#8a6a4a`, dark stain `#5a4030`, driftwood grey `#9a9488`, moss green `#5f8a6c`, pine green `#2c4a3e`, sage `#9ab08a`, willow green `#7fae5c`, lake teal `#3f827b`, sky blue `#86bcd9`, cream canvas `#f3e4ca`, warm white `#f4efe6`, barn red `#a8483a`, lantern gold `#e8b04a`, dusk rose `#c97a8a`, lilac `#8a7aa8`.
- **Materials:** weathered pine planks, rope, iron lantern hardware, river stones, canvas, moss.
- **Life (painted):** the willow, reeds and cattails swaying, drifting clouds, morning mist; at night fireflies and the boathouse's glowing windows and lantern. No moment for now (ducklings maybe later). Fish: Bluegill, Pond Perch · Lantern Catfish, Escaped Goldfish · Old Whiskers, The Lily Duchess · The Pond Mother.
- **Belongs:** small wooden things, lanterns, fishing gear, picnic touches, cabin warmth, wildflowers.
- **Doesn't belong:** anything tropical, big boats, modern metal or plastic, anything loud or neon.
- **Music and ambience:** gentle fingerpicked acoustic guitar or soft felt piano, slow and warm, like a lazy summer morning; a touch of glockenspiel. Ambience: birdsong, frogs at dusk, crickets and the odd owl at night, a soft lap of water.
- **Home today (painted 2026-11-24):** a duck-egg-blue timber boathouse seen from its long side, a front cross gable with a loft window and flower box, the angler fishing from the deck by the door, a rowboat in the slip underneath, an open deck with a ladder and mooring post, and a wooden folding chair (src/w_pond_paint.js).

## 2. Stonebrook River
- **On the card:** "Fast cold water over stones. Trout and pike that fight back." Depth 2–6 m.
- **Place and story:** a clear, quick river through temperate woods, with a working waterwheel. Fresh and outdoorsy, a bit more serious than the pond.
- **Culture and inspiration:** English and New England mill streams, stone-arch bridges, fly-fishing culture (waders, wicker creels, hand-tied flies), autumn in the Appalachians.
- **Palette:** crisp and cool. Clear blue sky, slate-blue water, moss and fern greens, warm grey river stone and brown timber. Dusk is coral and plum; night is the shared deep navy with cool stone.
  - Day: sky `#6aa6d8` → `#a8d0ec` → `#eef0e2`; water `#a8d4d8` → `#5a9aa4` → `#28525e`; hills `#6a9a5e`; stone `#bab2a2` / `#8a8478`; wood `#7a5a3e`, roof `#7a4a3a`; leaves `#6aa65a`.
  - Dusk: sky `#2a2a5a` → `#c0607a` → `#ffc890`; water `#f0a088` → `#7a5a86`; stone `#9a8a98`.
  - Night: sky `#05091a` → `#26306a`; stone `#4a5070`; rim `#9fb4ff`.
  - **Home colours (16):** river stone `#bab2a2`, dark stone `#8a8478`, slate `#5a6470`, mill oak `#7a5a3e`, dark oak `#4a3626`, roof brick `#7a4a3a`, iron `#3a3a40`, moss `#6a9a5e`, fern `#4f8050`, river blue `#5a9aa4`, deep teal `#28525e`, sky `#a8d0ec`, birch white `#eef0e2`, autumn orange `#c8783a`, maple red `#a8402e`, wheat `#d8c08a`.
- **Materials:** stacked fieldstone, river-worn timber, mill-wheel oak, iron bands, slate.
- **Life:** otters, a heron, a kingfisher, the turning waterwheel, falling leaves; at night otters and the waterwheel. Fish: River Chub, Brook Trout · Silver Pike, Muskellunge · Sturgeon Elder, Goldfin Ghost · King of the Rapids.
- **Belongs:** mill and stone-bridge character, fly-fishing gear, old wooden signs, autumn leaves.
- **Doesn't belong:** still or tropical water, sand, big sea boats, bright painted colours.
- **Music and ambience:** folk fiddle and acoustic guitar with a light, walking rhythm (Celtic and Appalachian folk feel). Ambience: rushing water over stones, the creak and splash of the waterwheel, birds, rustling leaves.
- **Home today:** a wooden dock. **Direction:** a stone-footed fishing platform by the mill: fieldstone piers, timber deck, a little mill-shed roof in side view; the seat a stump stool or a slatted bench.

## 3. Maplewoods (replaced Cherry Blossom Lake on 2026-11-25 as Maplewood Hollow, renamed 2026-11-30; id stays `blossom`; its own autumn fish since 2026-11-30)
- **On the card:** "A sleepy hollow in full autumn colour. Leaves drift onto the water, bass and trout glide under them, and the squirrels are definitely up to something." Depth 1–4 m.
- **Why it exists:** the director, 2026-11-25: "we're missing a fall themed map". Cherry Blossom's painted scene was scrapped with the painted maps; its fish were Cherry Blossom's koi until 2026-11-30 (director: "make sure fish match the new maple woods map"): now autumn-hollow takes on pond and creek fish (shiners, perch, bass, trout, pike, catfish, sturgeon; every name unique in the game) rising to autumn ones (Pumpkin Sunfish, Scarecrow Catfish, Harvest Moon Carp, Headless Horseman Catfish, Oakheart the mythic sturgeon); every fish kept its old id, size, value and rarity (`cm_waters.js`, third part of each entry).
- **Personality and purpose:** a cozy, slightly silly autumn hollow, not a real place: a treehouse to fish from, a scarecrow that fishes too (badly), a crow that keeps landing on it, a squirrel with an acorn plan. Drawn in the game's own style (Starfall and the Rockies are the style references), never painted.
- **Palette:** colours no other water leans on. Burnt orange, rust, burgundy, mustard and olive under a dusty-teal-to-apricot sky, over a sage-teal lake. Dusk goes rust and plum with an amber horizon; night is wine-black with warm pumpkin and window light.
  - Day: sky `#7fa6b0` → `#cfd3b0` → `#f3dcae`; water `#8aa098` → `#3e5a5e` → `#18282c`; hills `#8a7a3e`; far `#9a8a78`.
  - Dusk: sky `#2e1e3a` → `#a04a3e` → `#f0a058`; water `#c8785a` → `#4a3440`.
  - Night: sky `#0a0810` → `#2e2230`; water `#2a2a36` → `#06060c`.
  - Leaves (ML_LEAF): `#c8642a` burnt orange, `#a8361e` rust, `#7e2a3a` burgundy, `#d9a23a` mustard, `#b8762a` amber, `#e08a2a` pumpkin.
- **Scenery (src/w_maple.js):** hazy ridges dotted with autumn treetops (no mountains: a hollow is low); olive hills with a few dark spruces; a red covered bridge over the creek that feeds the lake; a pumpkin patch with hay bales, a split-rail fence and the fishing scarecrow; big mixed-colour maples along the shore; the squirrel's maple on the right bank with a raked leaf pile and a rake left leaning on it; rust cattails in the near corner.
- **Life:** falling leaves that land and float off, leaves drifting on the lake, geese heading south in a V, the crow, the squirrel's routine (out to the pile to bury an acorn, then home; it stays in its tree at night), the treehouse canopy swaying, morning and evening mist, rising fish. At night: bats, flickering jack-o'-lanterns in the patch and on the deck, the bridge lantern, the treehouse windows and stovepipe smoke.
- **The moment (every 45 s, 7 s):** a little leaf whirlwind spins across the water (ML_GUST).
- **Home:** a treehouse in a giant maple standing in the water behind the deck: a faded barn-red cabin on the branches with a burgundy shingle roof, a round window and a square one, a pennant and a stovepipe; a rope ladder down to the plank deck; pumpkins (one carved) and a mustard Adirondack chair on the deck. Fixed, no options (homes are fixed since 2026-11-24).
- **Belongs:** pumpkins, hay, scarecrows, cider, flannel, squirrels, geese, crows, covered bridges, falling leaves, cozy windows.
- **Doesn't belong:** realism for its own sake, snow, palms, neon, anything Japanese-specific (the koi left with the 2026-11-30 fish list).
- **Music:** for now the cozy home tune (Willow Pond's); its own fall music (acoustic guitar, fiddle, a slow harvest waltz) is a later job, on the director's word.
## 4. Saltmarsh Coast
- **On the card:** "Grey dunes and a long pier. Strong saltwater fish and the first tuna." Depth 4–20 m.
- **Place and story:** a windswept northern beach: grey dunes, marsh grass, a long pier, a sailboat offshore. The first taste of the sea.
- **Culture and inspiration:** the coasts of Maine, Cape Cod, Cornwall and the North Sea; clapboard fishing villages, lobster shacks, lighthouses, oilskin raincoats, maritime folk art.
- **Palette:** breezy and washed-out. Pale sky, sea-glass teal water, sand and dune grass, weathered silver-grey wood, with buoy red and lighthouse white as the only strong accents. Dusk is warm coral over a violet sea; night is navy with a lighthouse beam.
  - Day: sky `#5aa8e0` → `#9cd0ee` → `#e8f4f0`; water `#9adcd8` → `#3aa0a8` → `#145a6a`; sand `#e8d6a4` / `#c8b07a`; grass `#8aa85a`; wood `#8a6a4a`; lighthouse `#f4f0e6` with red `#c8483a`.
  - Dusk: sky `#2a2c5e` → `#d0687a` → `#ffcf8a`; water `#f8b088` → `#8a5a88`; sand `#c89a8a`.
  - Night: sky `#04081a` → `#22306a`; water `#243466` → `#03060e`; sand `#3a4268`.
  - **Home colours (16):** driftwood `#a8a090`, silver-grey `#8a8a84`, tar black `#2e2a28`, weathered blue `#5a7a8a`, sea glass `#9adcd8`, sea teal `#3aa0a8`, deep sea `#145a6a`, sand `#e8d6a4`, dune grass `#8aa85a`, rope tan `#c8a878`, buoy red `#c8483a`, buoy yellow `#e8c04a`, lighthouse white `#f4f0e6`, shingle brown `#6a5440`, gull grey `#c8ccd0`, oilskin yellow `#d8b030`.
- **Materials:** salt-greyed driftwood, tarred pilings, rope, net floats, buoys, galvanized cleats.
- **Life:** gulls, a seal, sandpipers, a sailboat, a crab, porpoises (every 42 s); at night the seal, the sailboat and porpoises. Fish: Mackerel, Flounder · Ghost Halibut, Stingray · Sailfin Sovereign, Krakenling · The Sea Serpent.
- **Belongs:** coastal fishing gear, lobster pots, weathered signs, beach grass, lighthouse feeling.
- **Doesn't belong:** tropical colours, jungle plants, polished wood, neon.
- **Music and ambience:** an unhurried sea-shanty feel: accordion or concertina, acoustic guitar, a hint of tin whistle. Ambience: surf, gulls, wind in the dune grass, a far-off bell buoy.
- **Home today:** a pier. **Direction:** the end of a weathered pier: tall tarred pilings into the surf, a small bait-shack roof in side view, a hanging lamp; the seat a crate or an upturned bucket stool.

## 5. Frostbite Lake
- **On the card:** "A frozen lake far north. Open leads in the ice, snow on the pines, and fish that like the cold." Depth 5–40 m.
- **Place and story:** ice fishing in the far north: open water through cracks in the ice, snowy pines, a pale sky, aurora at night. Quiet, cold, a warm lamp in the dark.
- **Culture and inspiration:** Finnish, Minnesotan and Canadian ice-fishing culture (ice huts, tip-ups, augers), Nordic knitwear patterns, Sámi and Inuit cold-country crafts (respectfully, as general cold-country craft), the northern lights.
- **Palette:** white and blue with warm light against it. Periwinkle sky, snow white, ice blue, dark spruce, with a warm stove-and-lantern orange. Dusk is rose and mauve on the snow; night is deep blue with a green aurora.
  - Day: sky `#6a8ad0` → `#a8bce8` → `#e8e4f4`; snow `#f6f8ff` / `#b8c4e4`; ice `#d8e8f6` / `#8aaad0`; water `#a8c0e0` → `#4a6a9a` → `#1a2a4a`; spruce `#3e5a78`; wood `#7a5440`; aurora `#7af0b0`.
  - Dusk: sky `#1e1e50` → `#8a5a9e` → `#f0a0b0`; snow `#f0d8e8`; ice `#d8c0dc`.
  - Night: sky `#030614` → `#1a2a5a`; snow `#8a9ac8`; aurora `#5af0a0`.
  - **Home colours (16):** snow white `#f6f8ff`, frost `#d8e8f6`, ice blue `#8aaad0`, glacier `#4a6a9a`, deep ice `#1a2a4a`, spruce `#3e5a78`, birch `#e8e0d0`, birch bark `#4a4440`, timber `#7a5440`, dark timber `#4a3428`, wool red `#b8383a`, wool cream `#f0e6d0`, stove iron `#2a2a30`, lantern orange `#f0983a`, aurora green `#7af0b0`, dusk mauve `#9a88b8`.
- **Materials:** snow, ice blocks, birch, fur and wool, canvas ice-hut walls, iron stove pipe.
- **Life:** an arctic fox, an owl, a seal, drifting ice floes, tip-up flags; at night the owl, fox and seal. Fish: Ice Cisco, Burbot · Taimen, Frostbloom Jelly · Yeti Carp, Glacier Leviathan · The Winter Heart.
- **Belongs:** ice-fishing tip-ups, a stove's warmth, knitted things, sleds, lanterns, aurora.
- **Doesn't belong:** green summer plants, sand, open-water boats, anything tropical, rainbows (rain falls as snow here: `WX_NOT`, 2026-11-30).
- **Music and ambience:** sparse celesta, music box and soft bowed strings with long, quiet notes (Nordic winter feel). Ambience: wind, creaking ice, snow crunch, a crackling stove.
- **Home today:** the ice (no deck). **Direction:** an ice-fishing hut on the ice: canvas or timber walls in side view, a stove pipe with a little smoke, a lantern, snow on the roof; the seat a bucket stool or a fur-covered sled. (It stands on the ice rather than on posts into the water.)

## 6. Canadian Rockies
- **On the card:** "A glacier lake of crystal-clear water under jagged peaks. Trout, char and river monsters, and a faint smell of maple syrup." Depth 2–40 m.
- **Place and story:** a turquoise glacier lake below huge jagged peaks, a waterfall, a canoe, beavers. Big, clean and wild, with a wink at Canada.
- **Culture and inspiration:** Banff, Lake Louise and Moraine Lake; national-park lodges and travel posters; canoe culture, Muskoka chairs, plaid flannel, maple syrup and Mountie-red details (lightly).
- **Palette:** crystal clear and majestic. Bright blue sky, startling glacier turquoise, dark spruce, white peaks, with flannel red and maple orange as warm accents. Dusk is soft rose on snow; night is deep navy over black spruce.
  - Day: sky `#3a86d8` → `#8cc4ec` → `#e8f4fa`; water `#7ad8d8` → `#2a9aa8` → `#0a4858`; spruce `#3e6450` / `#2e5040` / `#1e3a2e`; snow `#ffffff`; cabin `#6a5440`; stone `#9a948a`.
  - Dusk: sky `#1e2a5a` → `#a0608a` → `#ffb880`; water `#e8988a` → `#5a5a8a`.
  - Night: sky `#040a1c` → `#1e2c60`; water `#1e3a68` → `#0c1e3c`.
  - **Home colours (16):** cedar log `#9a6a42`, spruce log `#7a5a3e`, dark log `#4a3426`, granite `#9a948a`, dark granite `#5a5650`, glacier turquoise `#2a9aa8`, ice teal `#7ad8d8`, deep lake `#0a4858`, spruce green `#2e5040`, moss `#5a7a4a`, snow `#f4f8fc`, flannel red `#b8322a`, flannel black `#2a2626`, maple orange `#d8702a`, birch-bark cream `#ece2cc`, canoe green `#3a6a4a`.
- **Materials:** cedar and spruce logs, granite, canoe birch-bark, red-and-black flannel, maple.
- **Life:** beavers, a moose, geese, a canoe, a waterfall; at night beavers and the canoe. Fish: Mountain Whitefish, Longnose Dace · Mackinaw Lake Trout, Golden Trout · Old Barnacle Sturgeon, Sasquatch Catfish · Ogopogo.
- **Belongs:** log construction, canoes and paddles, maple leaves, plaid, trail signs, a faint maple-syrup joke.
- **Doesn't belong:** palm trees, sand beaches, neon, sea boats.
- **Music and ambience:** warm folk guitar and gentle banjo with a big, open, cinematic feel (national-park documentary warmth). Ambience: the waterfall, loons and geese, wind in the spruce.
- **Home today:** a rock ledge. **Direction:** a log-cabin-style platform on the ledge: round logs, a shingled lean-to roof in side view, a canoe resting on it; the seat a Muskoka (Adirondack) chair.

## 7. Coral Shallows
- **On the card:** "Warm turquoise water over a living reef. The colors are unreal and so are the fish." Depth 1–30 m.
- **Place and story:** a tropical reef seen from a sandbar: turquoise water, coral below, sea birds. Bright and joyful.
- **Culture and inspiration:** the Great Barrier Reef, the Maldives and the Caribbean; overwater thatched huts, snorkelling, beach-shack life, shell and coral crafts.
- **Palette:** saturated and sunny. Electric blue sky, turquoise water, white-gold sand, palm greens, with coral, mango and orchid accents. Dusk is hot pink and orange; night turns indigo with glowing water.
  - Day: sky `#2a9ae8` → `#6ccaf4` → `#d8f6f8`; water `#7ae8e0` → `#18b0c0` → `#0a6a8a`; sand `#f4e2b0` / `#d8bc80`; palms `#3a9a4a` / `#22703a`; hut `#c89a5a`, thatch `#d8b46a`; coral `#ff7a6a`, `#ffb84a`, `#c86ad8`.
  - Dusk: sky `#2a2a6a` → `#e0607a` → `#ffc070`; water `#ffa888` → `#a05a8a`.
  - Night: sky `#03081c` → `#1a3070`; water `#1e4a78` → `#020814`.
  - **Home colours (16):** palm wood `#9a7a52`, sun-bleached wood `#c8b088`, thatch `#d8b46a`, dark thatch `#a8843a`, sand `#f4e2b0`, shell white `#fbf2e4`, turquoise `#18b0c0`, lagoon `#7ae8e0`, deep reef `#0a6a8a`, palm green `#3a9a4a`, frond dark `#22703a`, coral `#ff7a6a`, mango `#ffb84a`, orchid `#c86ad8`, hibiscus red `#e0403a`, sky blue `#6ccaf4`.
- **Materials:** pale sand, palm wood, woven palm thatch, coral stone, shells, bright cloth.
- **Life:** a gannet, a ray, a turtle, parrotfish, a fish school; at night the ray, the turtle and a bait ball. Fish: Clownfish, Blue Damsel · Spotted Puffer, Eagle Ray · Reef Dragon, The Pearl Empress · The Rainbow Soul.
- **Belongs:** beach-hut thatch, shells, snorkel gear, surfboards, bright fabric.
- **Doesn't belong:** snow, pines, grey stone, heavy industry.
- **Music and ambience:** steel pan and ukulele with soft hand percussion, light and sunny (Caribbean and Pacific island feel). Ambience: soft surf, distant birds, bubbles.
- **Home today:** sand. **Direction:** a little thatched beach hut on stilts over the shallows: palm-wood posts, a thatch roof in side view, a hammock rail; the seat a beach chair or a hammock.

## 8. Florida Keys
- **On the card:** "Shallow, warm flats off a long old bridge: sport fishing heaven. Tarpon roll, sharks patrol, and something weird washes up every day." Depth 1–5 m.
- **Place and story:** the Keys: a long bridge between islands with traffic (lights at night), beaches under the keys, speedboats and sport-fishing boats, a lighthouse. Sunny, busy, a little absurd ("Florida Man Fish").
- **Culture and inspiration:** the Overseas Highway and Seven Mile Bridge, Key West conch houses, flats fishing for tarpon and bonefish, charter-boat culture, roadside kitsch (pink flamingos, neon motel signs kept daytime-pastel), the "Florida Man" joke.
- **Palette:** hot, bright and pastel. Deep blue sky, glowing aqua flats, white sand, with pastel conch-house pink, mint and lemon. Dusk is a flamingo-pink sunset; night is deep blue with bridge and lighthouse lights.
  - Day: sky `#2a9ce8` → `#7ad0f4` → `#e8faff`; water `#8af0e0` → `#28c0c8` → `#0a7090`; sand `#f4e6c0` / `#d8c490`; islands `#3a8a5a`; wood `#8a6a4a`.
  - Dusk: sky `#2a2a6a` → `#e8608a` → `#ffc070`; water `#ffa888` → `#a05a8a`.
  - Night: sky `#03081c` → `#1a3070`; water `#1e4a78` → `#0a2448`.
  - **Home colours (16):** boat white `#f4f6f4`, fiberglass cream `#ece4d0`, aluminium `#b8c0c4`, teak `#9a6a3a`, flats aqua `#28c0c8`, shallow mint `#8af0e0`, deep channel `#0a7090`, conch pink `#f0a0a8`, flamingo `#f06a8a`, mint `#9ae0c0`, lemon `#f4e07a`, sunset orange `#f8a050`, sand `#f4e6c0`, palm green `#3a8a5a`, navy trim `#1e3a5a`, cooler red `#d8483a`.
- **Materials:** fiberglass, aluminium boat rails, painted pastel wood, rope, coolers, bait buckets.
- **Life:** bridge traffic (cars, minivans, box trucks, semis), speedboats, pelicans, gulls, a fish school, leaping fish; at night the traffic lights and the lighthouse. Fish: Pinfish, Bluestriped Grunt · Permit, Tarpon · Grand Slam Bonefish, Hurricane Tarpon · Florida Man Fish.
- **Belongs:** flats skiffs, sport-fishing gear, coolers, pastel paint, flamingo kitsch, charter signs.
- **Doesn't belong:** snow, pines, ancient stone, quiet wilderness.
- **Music and ambience:** laid-back island rock: easy acoustic guitar, light steel drum, a beach-bar sway (trop-rock feel). Ambience: boat motors, gulls, traffic hum from the bridge, slapping water.
- **Home today:** a skiff. **Direction:** a flats skiff home: a fiberglass hull outline in side view, a T-top canopy, a cooler and rod holders; the seat a captain's chair or a cooler seat. (It floats and bobs instead of standing on posts.)

## 9. Brine Shelf
- **On the card:** "Open sea at the edge of the shelf. Marlin country. Bring heavy line." Depth 30–200 m.
- **Place and story:** the open ocean from a fishing boat: big swell, a whale, flying fish, an albatross, cargo and tall ships, a bell buoy. Adventure.
- **Culture and inspiration:** big-game fishing off Cabo, Hawaii and the Azores; classic sea-adventure tales; tall-ship sailing; nautical brass, signal flags and marlin trophies.
- **Palette:** wide and deep. Bright blue sky to a warm hazy horizon, deep ocean blues, white spray, with brass, varnished teak and signal-flag red, yellow and blue. Dusk is gold and coral; night is near-black navy.
  - Day: sky `#4a8ad0` → `#9cc4e4` → `#ffe8b8`; water `#a8d0d8` → `#2a7a9a` → `#0c3a5a`; far headland `#c8b8a0`; sail `#f4ead8`; ship `#5a5060`; buoy `#d8483a`.
  - Dusk: sky `#2a2458` → `#e0705a` → `#ffc060`; water `#ffb070` → `#8a4a6a`.
  - Night: sky `#030818` → `#1e2c60`; water `#22305e` → `#02040c`.
  - **Home colours (16):** hull white `#f2f2ee`, deck teak `#a8743a`, dark teak `#6a4626`, brass `#c8a04a`, chrome `#c0c8cc`, navy hull `#1e2e4a`, ocean blue `#2a7a9a`, deep ocean `#0c3a5a`, foam `#e4f0f0`, sail canvas `#f4ead8`, rope `#c8a878`, flag red `#c8382e`, flag yellow `#e8c03a`, flag blue `#2a5aa8`, life-ring orange `#f0782a`, horizon gold `#ffe0a8`.
- **Materials:** painted steel and teak decks, brass, heavy rope, life rings, fighting-chair hardware.
- **Life:** a whale, flying fish, an albatross, a cargo ship, a tall ship, a bell buoy; at night the whale and ships. Fish: Yellowtail, Atlantic Bonito · Swordfish, Mako Shark · Stormback Leviathan, Tempest Marlin · The Stormbringer.
- **Belongs:** big-game fishing gear, nautical brass, flags, outriggers.
- **Doesn't belong:** shore plants, docks on posts, cabins, anything still.
- **Music and ambience:** an adventurous sea theme: sweeping strings, French horn, a rolling rhythm like the swell (classic seafaring film-score feel, original). Ambience: swell, hull creaks, a bell buoy, wind.
- **Home today:** a boat. **Direction:** the stern of a sport-fishing boat: hull outline, a fighting chair, outriggers, a flybridge roof in side view; the seat the fighting chair. (It floats and rolls with the swell.)

## 10. Amazon Rainforest
- **On the card:** "A dark jungle river under roaring waterfalls. Piranhas in every shadow, arowanas leaping for insects, and giants in the deep." Depth 2–25 m.
- **Place and story:** deep rainforest: tall trees, cliff ledges with moss, a waterfall into a foaming pool, an island narrowing the channel, roots and lily pads. Lush, humid and mysterious.
- **Culture and inspiration:** the Amazon and Orinoco basins, river stilt villages (palafitos), dugout canoes, giant Victoria water lilies, Indigenous weaving and featherwork (as general inspiration, never a specific people's sacred designs), explorer journals.
- **Palette:** green on green. Misty sky, dark tannin-green water, layered jungle greens, with macaw red, blue and yellow, orchid pink and poison-frog accents. Dusk is a warm amber haze; night is teal-black with fireflies.
  - Day: sky `#5a9ac0` → `#a8d0d8` → `#e8f4e0`; water `#7a9a5a` → `#3a5a32` → `#142414`; jungle `#2e6a32` / `#1e5226` / `#123a18`; leaves `#3a8a3a` / `#a8e07a`; wood `#7a5a3e`; roof `#7a4a3a`.
  - Dusk: sky `#2a2a5a` → `#b06a6a` → `#ffb070`; water `#c08060` → `#4a3a3a`.
  - Night: sky `#040a14` → `#18303a`; water `#1a3030` → `#0a1a18`; leaves `#10241a`.
  - **Home colours (16):** hardwood `#7a5a3e`, dark hardwood `#4a3420`, vine `#5a6a2a`, palm thatch `#c8a85a`, dry thatch `#a8843a`, river clay `#a8683a`, jungle green `#2e6a32`, deep jungle `#123a18`, fern `#6aa04a`, leaf highlight `#a8e07a`, tannin water `#3a5a32`, macaw red `#d8302a`, macaw blue `#2a6ad8`, macaw yellow `#f0c83a`, orchid pink `#e070b0`, mist `#e8f4e0`.
- **Materials:** hardwood poles lashed with vine, palm-leaf thatch, woven baskets, river clay, bamboo.
- **Life:** macaws, dragonflies, a caiman, frogs, drifting branches (plus butterflies, a bullfrog, poison dart frogs, a river dolphin, an anaconda, a basilisk); at night fireflies, the caiman and frogs. Fish: Neon Tetra, Cardinal Tetra · Silver Arowana, Black Arowana · Golden Arowana, El Dorado Dorado · Boitata, the Fire Serpent.
- **Belongs:** stilt houses, dugout canoes, hammocks, woven goods, giant leaves, orchids.
- **Doesn't belong:** snow, stone castles, neon, tidy lawns.
- **Music and ambience:** layered hand drums, shakers and wooden flutes with marimba, mysterious but warm (rainforest world-music feel). Ambience: the waterfall, birds, insects, frogs, distant howler-monkey calls.
- **Home today:** a stilt deck (standing in the water, with real roof posts). **Direction:** a riverside stilt house: lashed hardwood stilts into the water, a steep thatch roof in side view, a hammock; the seat a hammock or a woven stool.

## 11. Midnight Deep
- **On the card:** "Far offshore on a trawler. The swell is huge, and the big game is bigger." Depth 500–3,000 m.
- **Place and story:** a working trawler far offshore in heavy swell; a ghost ship at night. Rugged and a bit eerie.
- **Culture and inspiration:** North Atlantic and Bering Sea trawlers, deckhand life (oilskins, floodlights, coffee in a tin mug), sea legends of ghost ships and the Flying Dutchman (as a general legend).
- **Palette:** dark, heavy and cold. Steel-grey sky and sea, near-black depths, with safety orange, floodlight yellow-white and rust as the only warm notes. Dusk is a bruised amber; night is almost black with cold light.
  - Day: sky `#3a4a5e` → `#6a7a8a` → `#a8b0b4`; water `#6a8290` → `#2a4256` → `#0a1826`; cliffs `#4a5662` / `#2e3a46`; rim `#d8e0e8`.
  - Dusk: sky `#1e1a36` → `#4a3048` → `#c8704a`; glow `#ff9a5a`; water `#8a5a5a` → `#2a2240`.
  - Night: sky `#02040c` → `#0e1834`; water `#14203e` → `#010208`; rim `#8aa0d8`.
  - **Home colours (16):** steel grey `#6a7480`, dark steel `#3a424c`, gunmetal `#2a2e34`, rust `#8a4a2a`, rust light `#b8683a`, safety orange `#f0782a`, float orange `#e85a2a`, oilskin yellow `#d8b030`, floodlight `#f4eccc`, net green `#4a6a5a`, deck black `#1a1c20`, sea grey `#6a8290`, deep sea `#0a1826`, foam white `#e8ecf0`, bruised amber `#c8704a`, cold rim `#8aa0d8`.
- **Materials:** rust-streaked steel, orange floats, nets, chains, deck lights, rubber.
- **Life:** a whale tail, a cargo ship, a ghost ship, spray; at night the whale tail and the ghost ship. Fish: Black Cod, Hatchetfish · Giant Squid, Sixgill Shark · Megamouth, Midnight Sovereign · The Abyss Emperor.
- **Belongs:** trawler gear (winches, nets, floodlights), oilskins, sea legends.
- **Doesn't belong:** shore, plants, cozy cabins on posts, bright colours.
- **Music and ambience:** deep, slow strings and low drones with a heavy pulse, ominous but steady. Ambience: heavy swell, metal groans, wind, a foghorn.
- **Home today:** a trawler. **Direction:** the trawler's work deck: steel rail, a net drum, a floodlit wheelhouse in side view; the seat a crate of floats or a steel bench. (It floats, with a heavy roll.)

## 12. Hollow Trench
- **On the card:** "Black water over a drop no one has measured. Things down here glow." Depth 3,000 m +.
- **Place and story:** a tiny raft over the abyss in near darkness, lit by glowing life and a wreck's lantern. Lonely, eerie, beautiful.
- **Culture and inspiration:** deep-sea documentaries of the Mariana Trench, bioluminescent creatures (anglerfish, siphonophores, comb jellies), shipwreck salvage, castaway rafts.
- **Palette:** black with cold glow. Dim teal and grey sky, black water, with bioluminescent cyan and violet as the light, and a single amber lantern. Dusk is grey-violet; night is pure black with cyan.
  - Day: sky `#1e3a48` → `#3a6a70` → `#8ab0a8`; water `#3a6a70` → `#123a44` → `#020e14`; rock `#2a3e46` / `#162630`; glow `#5afff0` and `#a080ff`.
  - Dusk: sky `#1a1a3a` → `#3a3a5e` → `#7a6a8a`; glow `#6afff0` / `#c080ff`.
  - Night: sky `#010508` → `#082028`; water `#0a2228` → `#000204`; rim `#6ad8c8`.
  - **Home colours (16):** salvage plank `#6a5a48`, dark plank `#3a3028`, tarred barrel `#4a3a2a`, barrel band `#5a5a5a`, rope `#9a8868`, old brass `#a8884a`, lantern amber `#f0b050`, sail scrap `#c8bca0`, abyss black `#020e14`, deep teal `#123a44`, trench teal `#3a6a70`, bio cyan `#5afff0`, bio violet `#a080ff`, pale glow `#b8e8dc`, wet rock `#2a3e46`, bone `#e0dccc`.
- **Materials:** salvaged planks, barrels, old lanterns, frayed rope, wreck brass.
- **Life:** eyes in the deep, jellyfish, plankton, a wreck lantern; at night jellyfish, plankton and eyes. Fish: Lanternfish, Bristlemouth · Vampire Squid, Barreleye · The Hollow King, The Maw Below · The Endless One.
- **Belongs:** salvage, lanterns, glowing life, a sense of great depth below.
- **Doesn't belong:** sunlit beaches, plants, cozy cabins, bright paint.
- **Music and ambience:** sparse ambient drones, glassy bell tones and slow pulses (deep-space and deep-sea ambient feel). Ambience: deep pressure hum, distant whale-like calls, a creaking raft.
- **Home today:** a raft. **Direction:** a salvaged raft home: barrels and planks lashed together in side view, an old ship's lantern on a pole, a scrap of sail as a roof; the seat a barrel. (It floats.)

## 13. Ember Springs
- **On the card:** "Steaming hot springs in a volcanic valley. The water glows at night, and so do the fish." Depth: Bubbling.
- **Place and story:** a volcanic valley: a smoking volcano with lava rivers, a rounded headland, hot springs, a geyser (every 45 s), ravens. Dramatic but warm.
- **Culture and inspiration:** Iceland's geysers and black-sand basalt, Japanese onsen (stone baths, steam, wooden buckets), Yellowstone's hot springs, Hawaiian lava flows; forge and ironwork crafts.
- **Palette:** ember glow. Rust and amber sky, molten orange water fading to black, black basalt, with lava orange, spring turquoise and iron. Dusk is crimson and fire; night is black-red with lava light.
  - Day: sky `#6a5a6a` → `#b88a7a` → `#f0c8a0`; water `#e8b090` → `#8a5a5a` → `#2a1a20`; basalt `#4a3a3a` / `#2a2024`; ground `#7a6258`; lava `#ff7a2a` / `#ffc04a`; hot pool `#7ad8d0`.
  - Dusk: sky `#2a1430` → `#8a2a3a` → `#ff7a3a`; water `#ff9060` → `#6a2a3a`; lava `#ff6a1a`.
  - Night: sky `#0a0408` → `#3a1418`; water `#5a2420` → `#060204`; rim `#ff9a6a`; lava `#ff5a10` / `#ffa020`.
  - **Home colours (16):** basalt `#4a3a3a`, black basalt `#2a2024`, obsidian `#1a1418`, ash grey `#7a6e6a`, volcanic earth `#7a6258`, iron `#3a3436`, forged iron `#5a4a44`, copper `#b8683a`, ember orange `#ff7a2a`, lava gold `#ffc04a`, crimson `#a83030`, spring turquoise `#7ad8d0`, steam white `#f0e8e4`, onsen cedar `#a87a52`, tile red `#b8483a`, amber sky `#f0c8a0`.
- **Materials:** black basalt, obsidian, iron, ceramic tiles, onsen-style stone, steam.
- **Life:** a geyser, ravens, moths, lava bombs, embers; at night moths and embers. Fish: Magma Minnow, Ash Perch · Blaze Ray, Geyser Bass · The Volcano King, The Ash Queen · The Heart of the Mountain.
- **Belongs:** stone hot-spring baths, iron lanterns, steam, warm glow, heat-proof stone.
- **Doesn't belong:** wood that would burn (wood only kept away from heat, like onsen cedar), snow, lush green, cold blue tones.
- **Music and ambience:** low taiko-style drums with warm brass and a slow, smoky melody, powerful but calm. Ambience: bubbling springs, geyser hiss, distant rumbles, crackling embers.
- **Home today:** stone. **Direction:** a hot-spring bathhouse platform: basalt blocks into the water, an iron-framed roof in side view, hanging iron lanterns; the seat a stone bench by a steaming pool.

## 14. Starfall Lake
- **On the card:** "A lake high above the clouds, where the stars come down to drink. Nobody quite knows how you got here." Depth: Endless sky.
- **Place and story:** a dreamlike lake in the sky: floating islands, star-blossoms, lanterns, wisps, a star whale. Magical and calm.
- **Culture and inspiration:** constellation maps and astrolabes, star myths from many cultures, Art Nouveau celestial posters, fairy-tale illustration, lantern festivals.
- **Palette:** starlit and dreamy. Indigo to lilac sky, violet water, lavender cloud-sea, with crystal violet and cyan, moon gold and planet peach. Dusk is pink and plum; night is deep indigo with bright stars.
  - Day: sky `#4a4aa8` → `#9a8ad8` → `#f0d8f0`; water `#c8b0f0` → `#6a5ab0` → `#1a1440`; cloud sea `#f4ecfa` / `#c8b8e0`; islands `#5a8a6a` / `#4a3a5a`; crystal `#b88aff` / `#7ae0ff`; planet `#f0b890`, ring `#e8d0ff`.
  - Dusk: sky `#1a1040` → `#7a3a8a` → `#ff9ab0`; water `#e8a0d0` → `#4a2a7a`.
  - Night: sky `#04021a` → `#2a1a5a`; water `#2a1e5a` → `#020108`; crystal `#a070ff` / `#5ad8ff`.
  - **Home colours (16):** moonstone `#e8e0f4`, silver `#c8c8d8`, starlight white `#fff8ff`, crystal violet `#b88aff`, crystal cyan `#7ae0ff`, deep violet `#6a5ab0`, night indigo `#2a1a5a`, lilac `#c8a0e8`, cloud lavender `#c8b8e0`, moon gold `#f0d080`, planet peach `#f0b890`, rose `#ff9ab0`, plum `#7a3a8a`, island moss `#5a8a6a`, twilight blue `#4a4aa8`, star ring `#e8d0ff`.
- **Materials:** crystal, moonstone, starlight glass, silver, floating stone.
- **Life:** a star whale, lanterns, star-blossoms, floating islands, wisps; at night the star whale and lanterns. Fish: Stardust Minnow, Moon Perch · Constellation Koi, Meteor Pike · The Moon Leviathan, The Star Weaver · The First Star.
- **Belongs:** crystal, constellations, floating things (here floating is the theme), soft light.
- **Doesn't belong:** mud, machinery, ordinary farm or city objects.
- **Music and ambience:** celestial pads, harp arpeggios, celesta and soft choir "ahs", slow and weightless. Ambience: soft wind chimes and a gentle hum.
- **Home today:** crystal. **Direction:** a floating crystal platform: crystal pillars fading into starry water, a moon-shaped canopy in side view, a star lantern; the seat a crescent-moon bench.

## 15. Animal Farm
- **On the card:** "A muddy farm pond where every fish is part animal. Moo. Baa. Blub." Depth 1–3 m.
- **Place and story:** a countryside farm pond: red barn, windmill, tractor, fields. Every fish is an animal crossed with a fish. Silly and sweet.
- **Culture and inspiration:** American Midwest and English countryside farms, county fairs, children's farm picture books, gingham and quilts, red barns and white fences.
- **Palette:** sunny and rustic. Bright sky, grass greens, muddy-green water, barn red with white trim, hay gold and gingham. Dusk is a golden-pink harvest evening; night is navy with fireflies and a warm barn window.
  - Day: sky `#5aa8e8` → `#a8d8f4` → `#fff4dc`; water `#9ab88a` → `#5a7a4a` → `#2a3a22`; fields `#6aaa4a` / `#4a8a3a` / `#3a6a2a`; barn `#b8322a`, roof `#5a2a22`; leaves `#6aaa4a` / `#d8f0a0`.
  - Dusk: sky `#2a2a5a` → `#c06a7a` → `#ffc080`; water `#e09a7a` → `#6a4a4a`.
  - Night: sky `#050a1a` → `#24306a`; water `#22305a` → `#101a30`.
  - **Home colours (16):** barn red `#b8322a`, dark barn `#7a2a22`, trim white `#f4f0e6`, fence grey `#9a948a`, weathered board `#8a6a4a`, hay gold `#e0c060`, straw `#d8b46a`, corrugated tin `#a8b0b4`, rust tin `#a8683a`, grass green `#6aaa4a`, field green `#3a6a2a`, pond green `#5a7a4a`, sky blue `#a8d8f4`, gingham blue `#5a8ad8`, sunflower `#f0c83a`, mud brown `#6a5038`.
- **Materials:** red-painted barn boards, hay bales, corrugated tin, fence rails, gingham.
- **Life:** ducks, a windmill, birds, a tractor; at night fireflies, a barn owl and ducks. Fish: Puppy Dogfish, Catfish · Zebrafish, Kangaroofish · Tigerfish, Eaglefish · Noah's Arkfish.
- **Belongs:** barn red, hay, milk cans, chickens and farm animals, scarecrows, picket fences.
- **Doesn't belong:** sea boats, neon, ancient ruins, snow.
- **Music and ambience:** bouncy banjo, fiddle and harmonica, cheerful country-fair feel. Ambience: farm animals (moo, baa, cluck), birds, a distant tractor.
- **Home today:** a hay dock. **Direction:** a barn-red dock: plank deck on fence-post supports, a tin lean-to roof in side view, hay bales; the seat a hay bale or a milk-can stool.

## 16. The Buffet
- **On the card:** "A lake of soup under a sky of whipped cream, with fish crossed with every dish from every buffet in the world." Depth 1–2 m (gravy).
- **Place and story:** a lake of soup in a world of food: whipped-cream sky, sprinkle rain, candles, a gummy bear rowing a cracker. Pure comfort-food comedy.
- **Culture and inspiration:** all-you-can-eat buffets and diners, candy-land and gingerbread fairy tales, food-art photography, birthday parties, fine-dining jokes (cloches, white tablecloths).
- **Palette:** warm, glossy and edible. Peach and cream sky, golden broth water, baked-crust land, with frosting pastels, cherry red, chocolate and candle gold. Dusk is warm rose-gold; night is cozy candlelit brown.
  - Day: sky `#f8b878` → `#fcd8a8` → `#fff6e4`; water `#e8b060` → `#c07a30` → `#7a3a10`; land `#f4ecd8` / `#e8d8b8` / `#c89858`; bank `#d8a860`.
  - Dusk: sky `#5a2a4a` → `#e07a6a` → `#ffd090`; water `#e09060` → `#a05a30`.
  - Night: sky `#1a0e1a` → `#5a3a3a`; water `#5a3a22` → `#3a2010`.
  - **Home colours (16):** gingerbread `#b8743a`, dark gingerbread `#7a4a22`, wafer `#e8c890`, biscuit `#d8a860`, chocolate `#5a3420`, milk chocolate `#8a5a3a`, icing white `#fff6ee`, strawberry frosting `#f4a0b0`, mint frosting `#a8e0c8`, lemon frosting `#f8e08a`, blueberry `#7a8ad8`, cherry red `#d8303a`, caramel `#d88a3a`, candle gold `#ffd060`, porcelain `#f0f0f4`, broth gold `#e8b060`.
- **Materials:** wafer, biscuit, chocolate, candy, gingerbread, icing, porcelain plates and cutlery.
- **Life:** a gummy raft, jelly, candles, sprinkles; at night the gummy raft and candles. Fish: Pizza Perch, Chicken Wing Wahoo · Lobster Thermidor Ling, Lasagna Lungfish · Golden Truffle Tuna, Michelin Star Snapper · The Endless Buffet Leviathan.
- **Belongs:** food as building material, cutlery, tablecloths, candles, sweets.
- **Doesn't belong:** realistic nature, machinery, gloomy colours.
- **Music and ambience:** playful jazz or bossa nova: brushed drums, upright bass, vibraphone, a restaurant-lounge sway. Ambience: gentle bubbling, a clink of cutlery, a soft sizzle.
- **Home today:** a platter. **Direction:** a gingerbread house on a serving platter: wafer or pretzel posts into the soup, an icing-trimmed roof in side view, a candle lantern; the seat a cupcake stool or a teacup chair.

## 17. Corporate Pond
- **On the card:** "A reflecting pool in a glass business park, ringed by towers and a stock ticker. The fish wear ties and talk about synergy." Depth 2 m (to the elevator).
- **Place and story:** a corporate plaza: glass towers, a stock ticker, a fountain, pigeons, a helicopter, paper planes. Office satire, kept cozy.
- **Culture and inspiration:** business-park plazas and reflecting pools, open-plan offices, stock-ticker boards, office humour (sticky notes, coffee, the water cooler), mid-century modern furniture.
- **Palette:** clean, glassy and cool. Office-blue sky, steel-blue water, concrete greys, with glass cyan, a corporate navy, coffee brown and one sticky-note yellow. Dusk is pink glass reflections; night is navy with lit windows.
  - Day: sky `#6a9ac8` → `#b8cce0` → `#eef2f6`; water `#9ab8cc` → `#4a6a88` → `#18283a`; towers `#7a8a98` / `#5a6a78` / `#3a4652`; plaza `#8a9a8a`.
  - Dusk: sky `#2a2a5a` → `#b06a8a` → `#ffb890`; water `#e0989a` → `#5a4a7a`.
  - Night: sky `#060a18` → `#202c50`; water `#1e2c50` → `#0e1830`.
  - **Home colours (16):** brushed steel `#a8b0b8`, dark steel `#5a6470`, concrete `#9a9a98`, light concrete `#c8c8c4`, glass cyan `#9ad0e0`, glass blue `#4a6a88`, corporate navy `#1e2e4a`, carpet grey `#6a6e74`, office white `#f4f6f8`, ficus green `#4a8a4a`, coffee brown `#6a4a32`, sticky-note yellow `#f8e070`, ticker green `#4ad86a`, ticker red `#e84a4a`, lanyard blue `#2a6ad8`, walnut veneer `#8a5a3a`.
- **Materials:** brushed steel, glass, concrete, carpet tiles, office plants, lanyards.
- **Life:** pigeons, a paper plane, a helicopter, a fountain, the ticker; at night window lights, the ticker and the helicopter. Fish: Intern Minnow, Spreadsheet Shiner · Unicorn Startup Fish, CFO Grouper · Trillion-Dollar Tuna, Activist Investor Marlin · The Invisible Hand.
- **Belongs:** office furniture, coffee cups, potted ficus, water coolers, sticky notes, charts.
- **Doesn't belong:** wild nature, rustic wood, ancient things.
- **Music and ambience:** smooth lounge or "elevator" jazz: electric piano, soft sax, gentle bossa beat, played straight-faced for the joke. Ambience: a fountain, distant traffic, a keyboard clatter, an email ping.
- **Home today:** a steel pier. **Direction:** an office-cubicle deck: steel posts into the pool, a glass awning in side view, a desk lamp; the seat an office swivel chair.

## 18. The Nile
- **On the card:** "The great river through the desert, past pyramids and sphinxes. Its fish carry the faces of gods and pharaohs." Depth 3–10 m.
- **Place and story:** ancient Egypt: the river past pyramids and a sphinx, papyrus, a felucca sailing, a caravan, a crocodile; bats at night. Golden and timeless.
- **Culture and inspiration:** ancient Egyptian temples and tomb paintings, hieroglyphs, papyrus and lotus, feluccas on the Nile, the gods (Ra, Anubis, Isis, Osiris) as friendly characters, gold and lapis jewellery.
- **Palette:** golden and timeless. Blue sky to warm sand-gold, deep teal river, sand and sandstone, with gold leaf, lapis blue, turquoise and papyrus green. Dusk is rose-gold and violet; night is deep blue with stars.
  - Day: sky `#4a9ad8` → `#a8d0e8` → `#fff0d4`; water `#5ab0b0` → `#2a7a80` → `#0a3a40`; sand `#e8c890` / `#c8a060`; dunes far `#d8b880`; palms `#4a8a3a` / `#2a5a2a`; trunk `#7a5a3a`.
  - Dusk: sky `#2a2050` → `#d0607a` → `#ffc070`; water `#e09a7a` → `#7a4a6a`; sand `#e0a070`.
  - Night: sky `#040818` → `#22306a`; water `#1e3a5a` → `#0a1e38`; sand `#4a4a60`.
  - **Home colours (16):** sandstone `#d8b880`, dark sandstone `#a8844a`, limestone `#ece0c4`, papyrus reed `#c8b060`, papyrus green `#6a9a4a`, palm wood `#7a5a3a`, linen `#f0e8d4`, gold leaf `#d8a830`, bright gold `#f0c84a`, lapis blue `#2a4a9a`, turquoise `#3ab0a8`, Nile teal `#2a7a80`, carnelian red `#b8402e`, ochre `#c8803a`, kohl black `#2a2428`, lotus pink `#f0a8b8`.
- **Materials:** sandstone, papyrus reed, palm wood, linen, gold leaf, painted hieroglyphs.
- **Life:** a crocodile, a felucca, a caravan, birds; at night bats and the felucca. Fish: Nile Tilapia, Bolti · Pharaoh Perch, Anubis Eel · Osiris Lungfish, Isis Moonfish · Ra, the Sun Barque.
- **Belongs:** papyrus, lotus, scarabs, hieroglyphs, linen awnings, sandstone columns.
- **Doesn't belong:** snow, pines, neon, modern machines, rain, storms and rainbows (a desert river: never in its weather, `WX_NOT`, 2026-11-30).
- **Music and ambience:** oud, ney flute and frame drum over a slow, warm groove, in a Middle Eastern scale. Ambience: reeds in the wind, river water, a distant camel, temple bells.
- **Home today:** a felucca. **Direction:** a papyrus reed boat home: a bundled-reed hull in side view, a linen sail or awning, a lotus lamp; the seat a carved wooden stool. (It floats.)

## 19. Circuit Lake
- **On the card:** "A neon lake in a city that never sleeps. The water hums, the sky is a hologram, and the fish run on batteries." Depth 0101 m.
- **Place and story:** a cyberpunk city lake: neon, flying cars, drones, neon rain, a hologram sky. Electric, with a friendly glow.
- **Culture and inspiration:** Tokyo and Hong Kong neon streets, 1980s synthwave and retro-future art, arcades, circuit boards, vending machines, friendly robots (cozy, never grim).
- **Palette:** neon on dark. Purple-to-pink hologram sky, deep blue water, night-blue city, with hot pink, electric cyan, acid green and chrome. Dusk deepens the pink; night is near-black with every sign lit.
  - Day: sky `#2a1050` → `#8a3a9a` → `#ff7ab8`; water `#5a3a9a` → `#1a1a4a` → `#05051a`; city `#1a1030`; glow `#ffd0f0`.
  - Dusk: sky `#1a0838` → `#6a2a8a` → `#ff5aa0`.
  - Night: sky `#05030f` → `#140a2a` → `#3a1a5a`; water `#2a1a5a` → `#0a0a28`; rim `#c8b8ff`.
  - **Home colours (16):** chrome `#c8ccd8`, gunmetal `#3a3e4a`, carbon `#1a1c22`, hot pink `#ff4ab8`, neon magenta `#d83ad8`, electric cyan `#3ae8ff`, deep blue `#1a1a4a`, violet `#8a3a9a`, hologram lilac `#c8a0ff`, acid green `#7aff4a`, warning yellow `#ffe04a`, LED white `#f4f8ff`, night purple `#2a1050`, cable black `#0e0e14`, sunset pink `#ff7ab8`, teal glow `#2ad8c8`.
- **Materials:** chrome, carbon fibre, glowing glass, LED strips, holograms, cables.
- **Life:** flying cars, neon rain, drones; at night flying cars and neon rain. Fish: Byte Minnow, Bit Shiner · Android Angelfish, Quantum Koi · Singularity Eel, Gigachip Koi · Ghost in the Mainframe.
- **Belongs:** neon signs, holograms, robots, glowing cables, vending machines, arcade cabinets.
- **Doesn't belong:** old wood, farm things, ancient stone, plain daylight greens.
- **Music and ambience:** synthwave: warm analogue synths, a steady drum machine, a bright arpeggio, chill rather than intense. Ambience: electric hum, rain, distant traffic, soft beeps.
- **Home today:** a hover platform. **Direction:** a hover pad: glowing anti-gravity supports fading into the water, a holographic canopy in side view, a neon sign; the seat a gaming chair. (It hovers without touching the water; that is the theme here.)

## 20. Mount Olympus
- **On the card:** "A lake above the clouds where gods of every land go fishing: Greek, Norse, Egyptian and more. Thunder is normal here." Depth: above the clouds.
- **Place and story:** a divine lake above the clouds: marble, a pegasus, an owl, sparkles, thunderbolts. Grand, legendary and a little playful.
- **Culture and inspiration:** Greek temples and statues, Norse runes and Yggdrasil, Egyptian sun discs, Renaissance ceiling paintings of the heavens, laurel wreaths and golden thrones; gods of every land fishing side by side.
- **Palette:** radiant and golden. Royal-blue sky to cream gold, bright cerulean water, marble whites, with gold, laurel green, bronze and storm violet for the thunder. Dusk is rose and gold on marble; night is deep royal blue with lightning.
  - Day: sky `#4a7ae0` → `#a0c0f4` → `#fff4dc`; water `#9ae0f0` → `#4aa0d8` → `#1a4a8a`; marble `#e8e4f0` / `#d8d4e4` / `#b8b4c8`; far peaks `#c8c8e0`.
  - Dusk: sky `#3a2a6a` → `#e07a9a` → `#ffd090`; water `#f0a8b0` → `#8a6aa8`; marble `#e8c8d0`.
  - Night: sky `#060a22` → `#2c3a7a`; water `#2a3a7a` → `#141e4a`; rim `#9fb4ff`.
  - **Home colours (16):** white marble `#f0ecf4`, veined marble `#d8d4e4`, shadow marble `#b8b4c8`, gold `#d8a830`, bright gold `#f4d060`, bronze `#a8743a`, laurel green `#6a8a4a`, olive `#8a9a5a`, royal blue `#2a4aa8`, cerulean `#4aa0d8`, sky blue `#a0c0f4`, cloud white `#ffffff`, storm violet `#5a4a9a`, lightning yellow `#fff07a`, Tyrian purple `#7a2a6a`, terracotta `#c8683a`.
- **Materials:** white marble, gold trim, laurel, clouds, bronze, mythic runes (Greek, Norse and Egyptian mixed).
- **Life:** a pegasus, an owl, sparkles, thunderbolts; at night the owl and sparkles. Fish: Nymph Minnow, Satyr Shiner · Poseidon Trident Fish, Thor Thunderbass · The Kraken, Yggdrasil Root Sturgeon · Chronos, the Fish of Time.
- **Belongs:** marble columns, laurel, gold, cloud wisps, lightning, mythic symbols from every land.
- **Doesn't belong:** modern objects, mud, farm things, neon.
- **Music and ambience:** heroic orchestral with lyre and harp, brass fanfares and hints of choir, grand but relaxed. Ambience: wind over clouds, distant thunder, a harp, a beat of wings.
- **Home today:** marble. **Direction:** a marble temple porch: columns running down into cloud-water, a pediment roof in side view, a golden brazier; the seat a marble throne or a cloud bench.

---

## Using this guide
- **Painted maps (director, 2026-11-24):** before a water is painted, its entry and its row on the distinctness board (docs/MAP_STANDARD.md › "The painted-map standard") say what makes it distinct: its building and supports, landmark position, framing and near corners, best hour, signature motion, moment or none, and the live events and weather that fit. Those fill in the ChatGPT prompt (docs/reference/CHATGPT_MAP_PROMPT.txt). Home customisation is gone; each water has one fixed building.
- **Map updates, creatures and music (batch 4):** new moments, creatures and sounds are checked against the water's culture, life, belongs / doesn't belong and music lines.
- **Keeping it current:** when a water changes (a new creature, a new moment, an approved home, new music), its entry is updated in the same commit.
