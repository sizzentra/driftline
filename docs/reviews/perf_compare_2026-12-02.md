# Phone performance: nine builds compared (2026-12-02)

Director: "If all we've done is improve things, how could this have happened? ... Please test that and be thorough" (after Cam's report of Android slowing down over time, qc 357).

## How it was measured
- Nine builds rebuilt from git in a separate folder: 11-24 (39d640b), 11-26 (f76303d), 11-29 (5d68588), 11-30 14:56 (f7a5131, before the weather overhaul), 11-30 23:35 (c200049, after it), 12-01 03:08 (a06e096, after the overnight batch), 12-01 10:32 (dcecc65, after the buildings), 12-01 12:10 (1b2fbf3, after the speed passes), now (50d19be).
- Each build's Android page at 956x440 (the iPhone's size; phone layout on, picture 808x383). The same scenes on every build: all 20 waters by day, by night, in rain and in a storm (weather and time forced, the same on every build), plus the aurora at its four waters. Per scene: processor time per frame (3 rounds of 40 frames, the middle round) and the painted area (the honest counter: ovals by their own box, only what lands on screen). Harness: `tools/measure/perfcompare/harness.js` and `prof.js` (copied next to the old builds under site/next/_perf while measuring, never published). Raw results: `docs/reviews/data/perf_2026-12-02/`.
- The PC is far faster than a phone (a frame here is 0.6 to 4 ms). What matters is the change between builds; a Pixel's processor is several times slower, so every ms here is several ms there.

## Results (PC, average over the 20 waters)
| Build | Day ms | Night ms | Rain ms | Storm ms | Aurora ms | Day screens | Rain screens | Storm screens |
|---|---|---|---|---|---|---|---|---|
| 11-24 | 0.75 | 0.95 | 1.07 | 1.09 | 2.94 | 4.06 | 6.05 | 6.25 |
| 11-26 | 0.71 | 0.86 | 1.02 | 1.12 | 2.96 | 3.83 | 5.92 | 6.13 |
| 11-29 | 0.82 | 0.92 | 1.00 | 0.93 | 2.86 | 3.83 | 5.93 | 6.13 |
| 11-30 14:56 | 0.66 | 1.08 | 0.75 | 1.25 | 2.56 | 3.83 | 5.93 | 6.13 |
| 11-30 23:35 (weather overhaul) | 1.17 | 1.21 | 1.32 | 1.43 | 3.46 | 3.76 | 9.00 | 9.21 |
| 12-01 03:08 (overnight batch) | 0.82 | 0.99 | 1.80 | 2.05 | 3.32 | 3.81 | 6.62 | 6.62 |
| 12-01 10:32 (buildings) | 0.60 | 1.01 | 1.94 | 2.00 | 3.28 | 3.83 | 6.60 | 6.63 |
| 12-01 12:10 (speed passes) | 0.63 | 1.08 | 1.68 | 1.80 | 3.06 | 3.79 | 6.43 | 6.37 |
| now | 0.73 | 1.01 | 1.61 | 1.91 | 2.85 | 3.80 | 6.43 | 6.37 |

Repeat run (60 frames a round, day / rain / storm): 11-29 0.84 / 0.95 / 1.13; 11-30 14:56 0.85 / 1.23 / 1.37; now 0.89 / 2.04 / 1.99.

## What it says
- Calm weather costs the same as a week ago, by day and by night, in time and in painted area. The art and buildings added since did not make calm frames heavier.
- Rain and storms cost about twice the processor time they did on 11-29 (about 1.0 to 2.0 ms here). Painted area barely moved (6.1 to 6.4 screens).
- The cause, measured by switching it off: the rain streaks. On 11-29 they cost about 0.1 ms; now 0.8 to 1.4 ms. On 12-01 (overnight batch) each drop became its own stamped picture (about 200 a frame, "High" graphics draws 1.6 times the base number of drops on every device) instead of three drawn paths. That helped a large PC screen's graphics chip (measured then at 2829x1431) but costs the processor per picture, and the processor is a phone's weak point.
- Not new: the aurora (3 to 4 ms at Frostbite and Starfall) and Midnight Deep's storm chop (1.6 ms, redrawn into its stored picture 60 times a second, so storing it saves no processor time) were as heavy before.
- A 4-minute soak earlier the same night (catches and water changes at phone size) found no growth in memory, page elements or frame work.

## The fix (phones only)
`PLAT.rainPaths` (`a3_plat.js`, false by default; phones true in `mobile/perf_round6.js`): rain streaks as one stroked path per depth band with round ends, as before 12-01; PC keeps the stamped pictures.
Measured on the same page, switching between the two, 5 rounds each (middle value):

| Scene | Paths | Pictures |
|---|---|---|
| Stonebrook rain | 1.98 ms | 3.79 ms |
| Saltmarsh rain | 1.28 ms | 2.49 ms |
| Willow Pond storm | 1.58 ms | 3.23 ms |
| Midnight Deep storm | 1.93 ms | 3.57 ms |

(Final version, after Codex round 1: two widths per band, canvas state restored, one shared drop loop.) Pictures of both (Stonebrook rain, Midnight Deep storm, Saltmarsh rain at night): mean pixel difference 0.04 to 0.06 of 255; the largest single pixel 14 to 26, only where two drops cross; no visible change (`tools/shots/rain2_*`).

## Open, for the director
- Whether this was what Cam felt needs his phone: the Pixel's heat and its own frame timing do not show on the PC.
- Two older costs could be cut further on phones, but each changes how something moves (Feel calls): Midnight Deep's storm chop refreshed 30 times a second instead of 60, and the aurora curtains refreshed less often on phones.
