# Rod balance: a first draft of numbers (2026-11-28)

For the director and Cam to change. Nothing here is in the game. It follows the director's direction:
- "i want them to specialize in stats not have a random purpose linked to events and weather"
- "again you're duplicating the rods": **one stat a rod, no two rods sharing it**
- "i want them all to be good in there own way ... so ... nothing is useless"

## What is wrong today (from the code)
- Every rod's levels give the same thing: +3% reel speed, −2% line tension, +2% rare fish chance a level (`rodBonus`, `d3_update.js`). Ten levels cost 770 Scales on every rod.
- Rare fish chance sits on 11 of the 18 rods, shiny chance on 3. The rods overlap, so the newest rod simply beats the older ones.
- One top attachment (tier 5) gives more than all ten rod levels.

## How the numbers below are made
- **The yardstick is the top attachment of the same stat.** Each attachment's tier-5 value is the game's own (Cam-tuned) idea of what a strong source of that stat is worth: +45% bite speed, +0.9 shiny chance, −28% line tension and so on. Using it means a +45% and a +90% are judged against what that stat normally gives, not against each other.
- **Every rod: level 0 gives half a top attachment, level 10 gives one and a half.** Each level adds a tenth. So a maxed rod is worth about 1.5 top attachments of its own stat, whichever rod it is. That is what makes them "good in their own way": equal strength, different things.
- **A rod's levels raise only its own stat.** The shared +3% reel / −2% tension / +2% rare per level goes away.
- Stats with no attachment get a yardstick from what rods give today: cast distance 20%, hotspots 80%.
- Stats that lower something stop short of 100% (snag strain at 80% on the rod; line tension and fish temper already have overall caps of 60% and 70% in the game).

## The table

| Rod | Its one stat | Yardstick (top attachment) | Level 0 | Level 10 | Today |
|---|---|---|---|---|---|
| Bamboo Rod | Nibble chance | +25% (Nibble Pouch) | +13% | +38% | nothing |
| Willow Rod | line tension | −28% (Ball Swivel) | −14% | −42% | +5% rare, −5% tension |
| Pondmaster | bite speed | +45% (Bright Bobber) | +23% | +68% | +10% bite, +10% trophy |
| Fibreglass Rod | reel speed | +36% (Oiled Gears) | +18% | +54% | +8% reel, −8% tension |
| Carbon Pro | cast distance | +20% (none; rods today) | +10% | +30% | +10% cast, +10% rare, +10% reel |
| Reef Runner | hybrid chance | +90% (Twin Hook) | +45% | +135% | +30% shiny, +15% bite |
| Frostbite Rod | fish temper | −45% (Calm Whistle) | −23% | −68% | −15% tension, +10% rare, −15% temper |
| Coral Caster | shiny chance | +90% (Lucky Charm) | +45% | +135% | +50% shiny, +15% rare, +10% bite |
| Storm Rod | rare-fish hold-back | −45% (Fighter's Grip) | −23% | −68% | +25% rare, +15% reel, +10% cast |
| Abyssal Spire | hook window | +0.45 s (Bite Bell) | +0.23 s | +0.68 s | +35% rare, −20% tension, +0.15 s hook |
| Magma Rod | snag strain | −80% (Snag Guard) | −30% | −80% | +40% rare, −25% tension, +20% reel |
| Starcaster | rare fish chance | +32% (Lead Sinker) | +16% | +48% | +55% rare, +50% hotspots, +15% cast |
| Rusty Old Rod | junk chance | +130% (Magnet Tip) | +65% | +195% | +60% junk, +10% trophy |
| Golden Rod | sale price | +26% (Price Tag) | +13% | +39% | +25% sale, +50% shiny |
| Rod of Tides | hotspots | +80% (none; rods today) | +40% | +120% | +30% rare, +100% hotspots, +15% bite |
| Leviathan Spine | trophy chance | +65% (Feather Fly) | +33% | +98% | +50% rare, +25% reel, −25% tension |
| Chill Rod | aquarium income | +52% (Aquarium Net) | +26% | +78% | −30% temper, +10% bite |
| Champion's Rod | XP | +32% (Logbook Clip) | +16% | +48% | +30% rare, +15% sale |

Not given to a rod (there are more stats than rods): favourite food pull, extra line (Deep Spool), rare fish chance at night (Glow Bead). They stay attachment stats.

## Decisions this needs (the director and Cam)
1. **The yardstick itself:** half a top attachment at level 0 and one and a half at level 10. Bigger makes rods matter more than attachments; smaller the other way.
2. **Slots.** Rods have 1, 2 or 3 slots today, and a slot holds a whole attachment, so slots would make some rods stronger again. Options: (a) every rod gets 3 slots, so picking a rod is only picking its stat (my pick, the simplest way to keep them all useful); (b) keep 1 to 3 slots and give rods with fewer slots a bigger stat.
3. **Prices and upgrade costs.** Rods cost 1,500 to 5,000,000 coins to buy, and the coin price of their levels climbs from 50,000 to 10,000,000 by rank. If every rod ends equally strong, should the dear ones still cost more to level? Options: one ladder for every rod, or keep the ranks (the dear rods are then a coin sink, not a power step).
4. **Starcaster gets weaker** (+75% rare fish chance at level 10 today, +48% here), and so does every rod that carried rare fish chance. Rare fish chance stays easy to get from Lead Sinker, bait, far casts, weather and Wisdom Pearls; the question is whether the top rods should keep a bonus for being late. Fine as drafted, or a small extra for the rods you open last?
5. **Which rod gets which stat:** the pairs follow each rod's own description ("Shiny fish love it", "the fishmonger can't say no to it", "points you to the good spots"); swap any you like.
6. **Old saves:** a player's rod levels stay; only what a level gives changes, so a level-10 rod gives its new level-10 value straight away.

## What comes after the decisions
Build it on the test builds behind a rollback tag, then measure each stat's real effect in play (`tools/measure.ps1`: catches, coins and finds an hour on the three test saves) to check no rod ends up useless, and tune from that.
