# Rod balance: the table as built on the test builds (2026-11-29); open points at the end

For the director and Cam to change. Nothing here is in the game. The director's direction:
- "i want them to specialize in stats not have a random purpose linked to events and weather"
- "again you're duplicating the rods": **one stat a rod, no two rods sharing it**
- "i want them all to be good in there own way ... so ... nothing is useless"
- "the important thing, is the better rods need to have better things" ... **"not supposed to give more, but more important things go on the better rods"**
- **"hook window, cast distance, snag strain, are all useless"**: none of the three is on a rod
- **Joystick Rod and Post Taco Bell Rod** (director, 2026-11-29): Willow Rod's night-only stat broke the rule against conditions and line tension "sucks", so "they need there own stats"; the director's own ideas: "a rod that gives minigame chance" and "a meme rod that makes funny noises", then "Post taco bell rod-fart noises and a new nickname for the willow one and mini games". Joystick Rod: minigame chance raises the 12% chance of a minigame after a catch (once 6 catches have passed), +50% to +150%. Post Taco Bell Rod: no stat; the cast, the bite and the catch play rude noises while it is in use. Bait saver was ruled out ("baits in the game suck"), faster fights and streak keeper too.
- **Rest mode speed** (director, 2026-11-29: "rest mode speed is a good one"): heavier fish is dropped (director: "heavier fish is also the same as trophy chance no?"; yes: trophy chance tilts every weight roll toward the heavy end and a trophy is a fish in the top tenth of its size range, so it already means bigger fish and more coins; renaming it "bigger fish" is open). Chill Rod ("Fish relax around it") gets rest mode speed, bites coming sooner while the angler rests; Storm Rod takes bite speed. Up to +200% at level 10 (director, 2026-11-29: "chill rod should go at least up to 200%"): resting today brings a bite every 3 to 10 minutes (30 s to 3 min with the Lazy Days skill at full rank, `restBiteTime`, `r_rest.js`); bite speed does not touch it. +200% means bites three times as soon: 1 to 3.3 minutes, or 10 s to 1 min with Lazy Days.
- **New species chance on Fibreglass Rod, oddity chance on Rusty Old Rod** (director, 2026-11-29: "i like oddity chance, no reason for one to be better"; "yes update the draft"): treasure chance is dropped; junk chance is renamed oddity chance (it raises every kind of oddity, not only junk); Fibreglass Rod gets new species chance, built like a hunt: each fish missing from your Fish Log gets its weight raised in `catchW`, the one weighting the catch roll and the on-screen odds share, so it never makes an unavailable fish bite and stacks with hunts. Renamed **Knowledge Rod**, description **"Mmmmm, indubitably."** (director, 2026-11-29: a higher-class joke; "Wisdom Rod" was set aside, Wisdom already names the pearls and the Boon). Rod of Tides gets hotspots back ("The water itself points you to the good spots") and Abyssal Spire takes Scales chance.
- **"i mean the first rod probably doesnt need anything"** (2026-11-29): Bamboo Rod carries no stat, and bait saver, the weakest of the new stats, is dropped.
- **"I lke scales chance, double catch is probably hard to implement"** (2026-11-29): three new stats fill the open rods: Scales chance (the director's pick), bait saver and heavier fish (Claude's, for the director to confirm). The 18 stats were laid in order of importance again, so several rods changed stat. The new stats need building and their numbers are guesses with no attachment to measure against; Scales chance touches the Scales economy (770 Scales level a rod).
- **"extra line and facourite food pull dont seem good either"** (2026-11-29): off the rods. That leaves 15 stats for 18 rods: Bamboo Rod, Willow Rod and Pondmaster are open until new stats are chosen (ideas for the director and Cam: bait saver, a chance a bait is not used up; Scales chance, more Scales from catches; heavier fish; double catch, now and then two fish at once).
- **"rare-fish hold-back this stat is garbage"** (2026-11-29): off the rods. With 17 stats left for 18 rods, Bamboo Rod, the free starting rod, carries none, and every rod above it took one stat down the list (Rusty Old Rod keeps junk chance, so Nibble chance went to Carbon Pro and treasure chance to Reef Runner).
- **"i also dont think fish temper is good"** (2026-11-29): off the rods too. A new stat, **treasure chance**, takes its place: of the oddities you hook, more are rare finds and treasures (today the kind of oddity is fixed by weights in `pickJunk`, so nothing raises it). It sits right after junk chance (Rusty Old Rod): one rod brings up more oddities, another better ones. Its numbers (+25% to +75% more rare finds and treasures) are a first guess with no attachment to measure against.

## What is wrong today (from the code)
- Every rod's levels give the same thing: +3% reel speed, −2% line tension, +2% rare fish chance a level (`rodBonus`, `d3_update.js`).
- Rare fish chance sits on 11 of the 18 rods, shiny chance on 3: the rods overlap, and the late rods just carry bigger numbers of the same things.
- One top attachment (tier 5) gives more than all ten rod levels.

## How the numbers are made
- **One stat a rod**, raised only by that rod's levels. The shared +3% reel / −2% tension / +2% rare per level goes away.
- **Every rod is equally strong in its own stat:** level 0 gives half of the top attachment of that stat, level 10 one and a half (+45% bite speed is the Bright Bobber's top tier, so the bite speed rod goes +23% to +68%). The yardstick is the attachment because its tiers are already the game's (Cam-tuned) idea of a strong source of each stat; hotspots, which has no attachment, uses 80% from today's rods.
- **The better the rod, the more important its stat.** The rods are ranked as the game ranks them today (the coin price of their last upgrade, Bamboo first, Leviathan Spine last); the stats are ranked by how much they matter to a player, and the two lists are laid side by side. The ranking of the stats is Claude's first guess and the main thing to change.
- With hook window, cast distance and snag strain out there are exactly 18 stats for 18 rods.

## The table (rods from first to best, stats from least to most important)

| # | Rod | Its one stat | Level 0 | Level 10 | Today |
|---|---|---|---|---|---|
| 1 | Bamboo Rod | none: the free starting rod | | | nothing |
| 2 | Joystick Rod (was Willow Rod) | minigame chance (new: the minigames after a catch come up more often) | +50% | +150% | +5% rare, −5% tension |
| 3 | Pondmaster | Nibble chance | +13% | +38% | +10% bite, +10% trophy |
| 4 | Knowledge Rod (renamed from Fibreglass Rod) | new species chance (new: fish missing from your Fish Log bite more often) | +50% | +150% | +8% reel, −8% tension |
| 5 | Rusty Old Rod | oddity chance (today called junk chance) | +65% | +195% | +60% junk, +10% trophy |
| 6 | Post Taco Bell Rod (was Carbon Pro) | no stat: rude noises on cast, bite and catch | | | +10% cast, +10% rare, +10% reel |
| 7 | Reef Runner | reel speed | +18% | +54% | +30% shiny, +15% bite |
| 8 | Frostbite Rod | hybrid chance | +45% | +135% | −15% tension, +10% rare, −15% temper |
| 9 | Coral Caster | XP | +16% | +48% | +50% shiny, +15% rare, +10% bite |
| 10 | Chill Rod | rest mode speed (new: bites come sooner while you rest) | +67% | +200% | −30% temper, +10% bite |
| 11 | Storm Rod | bite speed | +23% | +68% | +25% rare, +15% reel, +10% cast |
| 12 | Golden Rod | aquarium income | +26% | +78% | +25% sale, +50% shiny |
| 13 | Abyssal Spire | Scales chance (new: more Scales from catches) | +15% | +45% | +35% rare, −20% tension, +0.15 s hook |
| 14 | Rod of Tides | hotspots | +40% | +120% | +30% rare, +100% hotspots, +15% bite |
| 15 | Magma Rod | trophy chance | +33% | +98% | +40% rare, −25% tension, +20% reel |
| 16 | Starcaster | sale price | +13% | +39% | +55% rare, +50% hotspots, +15% cast |
| 17 | Champion's Rod | shiny chance | +45% | +135% | +30% rare, +15% sale |
| 18 | Leviathan Spine | rare fish chance | +16% | +48% | +50% rare, +25% reel, −25% tension |

Some rods' descriptions no longer match their stat (Coral Caster: "Shiny fish love it"; Golden Rod: "The fishmonger can't say no to it"). Either the descriptions are rewritten, or rods next to each other swap stats (Golden Rod and Starcaster, Coral Caster and Champion's Rod) where the ranking allows.

## Decisions this needs (the director and Cam)
1. **The order of importance of the stats.** The table follows it exactly, so moving a stat up or down moves it to a better or an earlier rod.
2. **Slots: decided** (director, 2026-11-29: "give every rod 3 slots"), built on the test builds.
3. **How big a rod is against an attachment:** half a top attachment at level 0, one and a half at level 10.
4. **Descriptions or swaps** where a rod's description no longer fits.
5. **Old saves:** rod levels stay; a level just gives its new value.

## Follow-up the director raised
Hook window, cast distance and snag strain are "useless" and fish temper is "not good" and rare-fish hold-back "garbage" (director). They still exist elsewhere: Bite Bell (hook window), Snag Guard (snag strain), Calm Whistle (fish temper), Fighter's Grip (rare-fish hold-back), Deep Spool (extra line), Scent Bead (favourite food pull) and the cast distance on rods today, plus skills that raise them. What to do with those attachments and skills (give them a stat that matters, or remove them) is a decision for the rework; noted in PLAN.

## What comes after the decisions
Build it on the test builds behind a rollback tag, then measure each stat in play (`tools/measure.ps1`: catches, coins and finds an hour on the three test saves) to check the order of importance holds, and tune from that.
