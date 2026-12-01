# Codex: the architecture overhaul, phases 1 and 2 (2026-12-01)

## Audit of the home, deck, support and bridge code (`2026-12-01_081554_80e9bd_audit_r1.json`)
13 points. Fixed in the Stonebrook rebuild:
- ARCH-01: the home picture starts a fixed height above the deck. The new roof and dormer stay well inside it on PC and phones.
- ARCH-07: support ripples ran upstream at Stonebrook. `hfRings` now takes the home's `flow`, and Stonebrook is -1.
- ARCH-08: lit arched windows only lit their lower rectangle. The mill's windows are now rectangular casements under flat stone arches, so the whole pane lights.
- ARCH-09: the stone under the water now fades itself (`destination-out`), with no box painted over it.
- ARCH-13: the mill's frame was computed from two places. Every painted part now takes it from the paint context.

Replaced by the new drawing: ARCH-03, -04, -06, -11 (the old bridge and the old race arch).

Waiting for the building standard (phase 3): ARCH-02 (the right edge of the home picture), -05 (the picture's key leaves out some inputs), -10 (shared deck and support geometry), -12 (home reflections need a source and the bob).

## Review of the Stonebrook change, STANDARD round 1 (`2026-12-01_083127_2c920c_standard_r1.json`)
- DL-01 (important), the quay steps ran past the home picture's right edge: **fixed.** The steps end inside `HF.pw()*1.14`.
- DL-02, the even-odd arch cut left a 2-pixel strip of stone under each arch: **fixed.** The body now reaches the arches' foot.
- DL-03, live current lines crossed the bridge piers: **fixed.** The bridge's area is left out of the current lines' clip.
- DL-04, a trestle leg stood in front of a lit mill window: **fixed.** No leg stands in front of a window.
- DL-05, the reflection reverses the strip order but each strip stays upright: **left as it is.** Each strip is 2 to 3 pixels tall, so the upright inside of one strip cannot be seen.

Checks after the fixes: gate, start-up and maps pass (`sweep_all -Saves new -Only gate,boot,maps`). Before the fixes, the quick check passed everything except C32 hair, a known failure of the uncommitted character work.
