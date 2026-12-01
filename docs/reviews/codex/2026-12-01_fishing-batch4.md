# Codex review: fishing audit batch 4 (old and damaged saves), 2026-12-01

Director, 2026-12-01: "1 then 2" (1 = the two save fixes). Level CRITICAL (saves).

## The change
- **F04:** a save from before the pearl rework (pearlV below 2) had its pearls converted ×0.4 in migrate's core, but `voyClean` seeded Pearl Legacy (`pearlOld`, part of `coinMult`) from the raw count: 2.5 times too much.
- **F20:** the Boon-point seeding looped once per voyage, so a damaged save with a huge voyage count froze loading. Now `voyBoonPtsUpTo(T)` works it out directly.

## Round 1 (`2026-12-01_135305_ac304d_critical_r1.json`): problems found, all fixed
| Finding | Verdict | What was done |
|---|---|---|
| F04-version-normalization: a broken `pearlV` marker was treated as missing by the core (pearls converted) but not by `voyClean` (legacy unconverted) | confirmed | `pearlOld` is seeded from `m.pearls`, the count the core already cleaned and converted |
| F20-startup-cap: the cap ran only in the late pass, which the start-up read (`coreOnly`) skips | confirmed (by reading `migrate`) | the count is floored and capped at `VOY_MAX` (b_data.js) in the core |
| F20-fractional-tides: 11.5 voyages seeded points for 11 but Prestige read 11.5 | confirmed | the count is floored in the core |

Regression test (`bn_qa04.js`): pre-rework 100 pearls → legacy 40; a broken marker gives legacy equal to the pearls; a reworked save keeps 100; the direct sum equals the old loop for voyages 1 to 300; 11.5 voyages read as 11 in both reads; 10^15 voyages load in about 1 ms as 100,000 in both reads.

saveprobe: every current save is identical; only the old pre-rework saves differ (Pearl Legacy 40 → 16 and the coins that follow from it).

## Round 2 (`2026-12-01_135727_ab119c_critical_r2.json`): one bug, one tidy-up, both done
| Finding | Verdict | What was done |
|---|---|---|
| F04-pearl-migration-marker: a damaged save storing `pearlMig` as the text "1" re-ran the step and replaced the Legacy with the spendable pearls (older than this change, same lines) | confirmed | the markers are read as numbers (`+raw.pearlMig`, `+raw.boonMig`); the same weakness in the Tide Pass catch-up (`+raw.passMig`, `cj_tidepass.js`, a re-run would grant its rewards twice) fixed with it |
| F20-duplicate-voyage-normalization: the sum repeated the range checks migrate's core already does | accepted | `voyBoonPtsUpTo(T)` takes the core's whole, capped count |

The regression test adds a converted save with its marker as text: Legacy 40 kept. Passes; saveprobe unchanged (current saves identical).

## Round 3 (`2026-12-01_140121_c9a0ac_critical_r3.json`, the last allowed): two damaged-save cases, both fixed
| Finding | Verdict | What was done |
|---|---|---|
| A marker stored as an object (`{"toString":null}`) made the number conversion throw and stopped the step before Legacy and Boon points were set; `true` or `[1]` counted as done | confirmed | one helper, `migDone(v)` (`c_logic.js`): only 1 or "1" counts as done, other types are never converted; used for `pearlMig`, `boonMig`, `passMig` |
| Tide Pass catch-up paid a pearl or Boon tier again when a converted save lost only its `passMig`, although `pass.got` still recorded it | confirmed | the catch-up skips a tier whose recorded reward is already this one |

Regression test adds: a damaged marker object (Legacy 40 and the Boon points for 12 voyages), a converted save without its Tide Pass marker (not paid again), an old save still owed the tier (paid once). All pass in the test build; saveprobe unchanged (current saves identical; old pre-rework saves differ only by Pearl Legacy and the coins it drives). No round 4 (the limit is three); the round 3 fixes are proven by those tests.
