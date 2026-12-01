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
- DL-05, the reflection reverses the strip order but each strip stays upright: left at first (the strips are 2 to 3 pixels tall), then **fixed** with the homes' ARCH-01 below: every strip is flipped.

Checks after the fixes: gate, start-up and maps pass (`sweep_all -Saves new -Only gate,boot,maps`). Before the fixes, the quick check passed everything except C32 hair, a known failure of the uncommitted character work.

## Phase 3 and the first round of phase 4, STANDARD round 1 (`2026-12-01_085405_216bee_standard_r1.json`)
- ARCH-01 (important), each reflection strip was drawn upright: **fixed.** Every strip is flipped (the homes and the Stonebrook bridge).
- ARCH-02 (important), a boat's reflection bobbed with the hull: **fixed.** Floating homes keep their reflection in a picture of their own, drawn each frame moving against the bob.
- ARCH-03, the forward rub rail did not follow the sloping sheer: **fixed.**
- ARCH-04, my swim platform was drawn on top of an existing one: **fixed.** Mine is removed.
- ARCH-05, the bay's fill covered the new knee braces: **fixed.** The braces are drawn after the fill.

Checks: the quick check passed except C32 hair (the uncommitted character work, a known failure).

## Round 2, STANDARD round 1 (`2026-12-01_090553_11bfaa_standard_r1.json`)
- ARCH-01, two Maplewoods posts stood closer than a bay: **fixed.** Three posts now (by the trunk, mid-span, the end).
- ARCH-02, Olympus joints could run below the podium: **fixed.**
- ARCH-03, the Maplewoods trunk had two water passes: **fixed.** Its own `hfSink` is removed.

Checks: the quick check passed except C32 hair (the character work). The maps step had only checked a water called `maple`; it now checks `blossom`.

## iPhone feedback fixes, STANDARD round 1 (`2026-12-01_091939_40ca74_standard_r1.json`)
- DL-01, the fly line snapped when the false cast ended: **fixed.** The line's end and the rod move in one continuous motion.
- DL-02, the false cast could still rise above the bridge's feet: **fixed.** It is kept low.
- DL-03, a single window could run past the wall: **fixed.** The margin covers the trim, and no window is drawn when none fits.
- DL-04, the arch haze ended in a hard edge: **fixed.** It fades out.

## Round 3, STANDARD round 1 (`2026-12-01_093058_d8f36c_standard_r1.json`)
- DL-01 (important), Ember's timber sill floated above the lower columns: **fixed.** Every column top sits flush under the sill.
- DL-02, one Starfall crystal hung clear of the new outline: **fixed.**
- DL-03, the trawler's forward fender hangers started below the risen sheer: **fixed.**
- DL-04, the skiff's contact stripe ran behind the raked transom: **fixed.**
- DL-05, Starfall's outline was computed twice: **fixed.**

Checks: the quick check passed except C32 hair (the character work).

## The willow's light, STANDARD round 1 (`2026-12-01_095417_9d7d1e_standard_r1.json`)
- DL-01 (important), the reflection grew stronger during a fade: **fixed.** The reflection takes one picture per layer, with no overlay.
- DL-02 (important), a second light change mid-fade could drop layers: **fixed.** The complete old set is kept until the fade ends.
- DL-03, the old still layer moved in front of the curtains mid-fade: **fixed.** Each layer's old picture is laid over its new one in place.
- DL-04, the old pictures stayed after leaving the pond: **fixed.** A new water clears them (`V3NEWSCENE`).

## The last buildings, STANDARD round 1 (`2026-12-01_102500_d2c3f5_standard_r1.json`)
- MAPLE-01, the wider door could overlap the square window: **fixed.** The door's width stops short of the window.
- MAPLE-02, the door came out shorter than the angler on short screens: **fixed.** It is 0.9 of the wall, up to the angler's height.
- MAPLE-03, the height cap does not guarantee the roof clears the canopy: **checked in pictures** on PC and at iPhone size, where the roof shows.
- HOME-01, a home preview could take the current water's waterline: **fixed.** `HF.wl(dockY,id)`; the stored picture keeps its own `c.wl`.

## Speed: Midnight Deep's cloud strips, STANDARD round 1 (`2026-12-01_110557_ecdebd_standard_r1.json`)
- DL-DEEP-01, the stored strip was drawn squeezed to the strip size instead of its own: **fixed.**
- DL-DEEP-02, the key rounded the horizon while the paint used it exactly: **fixed.**
- DL-DEEP-03, the strip and the lightning tops each worked out the masses: **fixed.** `deepMass` serves both.

## Speed: the three stored pictures, STANDARD round 1 (`2026-12-01_112852_6a7011_standard_r1.json`)
- F01 (important), a moving horizon in the key could force a redraw every frame: **fixed.** The swell and chop leave the horizon out of the key and are placed at the current horizon; only a real move redraws.
- F02, the swell picture could keep spray after effects were turned off: **fixed.** The effects setting is in its key.
- F03, the light web could keep the old palette or strength until the next redraw: **fixed.** Both are in its key.
- F04, the chop picture could cut off the tallest crests: **fixed.** It starts 3% of the screen above the horizon.
- F05, the 60-a-second limit could skip a nominal 60 Hz frame: **fixed.** A small margin.
- F06, the density cap at DPR 2 differed from my task text: **left as it is.** The game caps the density at 2 everywhere.

## Speed step 3 and the storm clouds, STANDARD round 1 (`2026-12-01_120521_e4517f_standard_r1.json`)
- DL-01, fading clouds still hid the stars: **fixed.** The star mask follows the same fade.
- DL-02 and DL-03, the limits sit a hair under 50 and 60 a second: **left as they are, by design.** On a 120 Hz screen they redraw every third and every second frame.
