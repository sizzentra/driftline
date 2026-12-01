# Codex review: overnight environment batch (2026-12-01), CRITICAL

Scope: the shared rendering changes (willow layers, crest buffer and streak sprites, rain sprites, sun and moon reflection, storm sky, aurora curtains, hfSink) and, from round 2, the per-water art.
Earlier: the performance audit `2026-12-01_003625_6b6e3c_audit_r1.json` (P01 to P14; done tonight: P02, P03, P05, P11, P14; P12 skipped; rest open in the night log).

## Round 1 (`2026-12-01_020818_9f0ede_critical_r1.json`)
| id | kind | finding | resolution |
|---|---|---|---|
| DL-01 | confirmed bug, important | hfSink covered the open water between posts (Corporate), hiding reflections and weather there | Corporate: one cover per post; Ember: its columns are contiguous, so one cover up to the last column only |
| DL-02 | suspected, important | a zero-size scene could make zero-height or NaN willow canvases | `v3willow` returns unless W>8, H>8 and hz>0 |
| DL-03 | confirmed bug, minor | a full storm only dimmed the sun | visibility `clamp(1-gloom*1.43)`: gone at storm gloom .7, about a fifth left in rain |
| DL-04 | confirmed bug, minor | a density change kept the willow layers at the old density | density added to the willow key |
| DL-05 | confirmed bug, minor | sprite backing rounding bent the rain streak's lean at fractional DPR | `v3streak` and `RAIN_SPR` stamp at backing size / dp |
| DL-06 | confirmed bug, minor | aurora rays reached above the curtain | rays stop inside the curtain (.92 of its height) |
| DL-07 | recommendation | Midnight Deep rebuilt a constant lobe array per cloud mass every frame | `DEEP_LOBES` made once |
| DL-08 | recommendation | leftover willow fields `turn`, `boxes` | removed, with the thumbnail snapshot entry |

## Round 2 (`2026-12-01_021424_f371fa_critical_r2.json`): the whole batch, per-water art included
| id | kind | finding | resolution |
|---|---|---|---|
| DL-R2-01 | confirmed bug, minor | aurora rays still poked past a rising hem | rays clipped to their curtain's own shape |
| DL-R2-02 | confirmed bug, minor | the water tint was wider than Corporate's posts and Saltmarsh's piles | tint bounds now match the posts and piles exactly |
| DL-R2-03 | confirmed bug, minor | Buffet's light and shade still clipped to the old mound outline | the shading moved inside the new mound's clip; the old outline is gone |
| DL-R2-04 | confirmed bug, minor | the push pole's highlight was upright while the pole leans | the highlight follows the pole's edge |
| DL-R2-05 | recommendation | Deep's cloud positions are rebuilt each frame | open (no measured cost; Deep's sky is a small part of its frame) |
| DL-R2-06 | recommendation | cache the sunflower heads | open (four flowers in a corner) |
| DL-R2-07 | recommendation | one gradient for the three reflection bands | done; the incoming alpha is restored |
| DL-R2-08 | recommendation | build the general rain sprites with v3streak | open (both already share the same sizing rule) |

## Round 3: second round of art and the late first-round changes
Files: farm animals (`cn_waterart.js` `waCow`, `w_farm.js`), the Willow Pond deer (`w_pond.js`), the sport-fisher's water contact (`cw_sportfisher.js`), Corporate's reflection bands (`w_corporate.js`), Saltmarsh piles and deck beam (`cw_saltshack.js`); and from the first publish, not yet reviewed: staggered home lights (`cv_homefmt.js` `hfLights`), the Nile boat (`cw_reedboat.js`), the Keys channel (`w_keys.js`).
Result `2026-12-01_025944_6a31bc_critical_r3.json`:
| id | kind | finding | resolution |
|---|---|---|---|
| DL-R3-01 | confirmed bug, minor | the drinking deer's muzzle never reached the water | the neck drops with the dip and the head turns further, so the muzzle meets the waterline |
| DL-R3-02 | confirmed bug, minor | the sheep's topknot stayed put when it grazed | the topknot is placed from the head |
| DL-R3-03 | confirmed bug, minor | the Keys channel had opacity steps at its banks | four nested layers at lower opacity feather the banks |
| DL-R3-04 | suspected, minor | Corporate's ripple bands set the canvas opacity to 1 | the incoming opacity is multiplied in and put back |
| DL-R3-05 | suspected, minor | the cow's tail changed stroke settings outside a save | the cow is drawn inside its own save/restore |
| DL-R3-06 | recommendation | compute each light's dusk delay once | open (a hash per light per frame; there are at most a few lights) |
