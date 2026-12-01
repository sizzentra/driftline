# The building standard (phase 3 of the director's architecture note, 2026-12-01)

Made from the Stonebrook prototype. Every home, platform and boat is checked against it before it is shown to the director. It is shared, but the buildings stay distinct: it says what must be true, never what a building looks like. The director's note itself is in `architecture_note_2026-12-01.md`.

## 1. What holds it up (answer it in the picture)
- **On land:** a foundation you can see, made of what the place has (stone, timber sills, concrete).
- **Over water:** supports placed under what they carry: the building's corners and walls, the deck's end, the middle of a long span. Never 3 or 5 evenly spaced posts whatever stands above them. A long span gets a beam or bracing.
- **Floating:** something that floats (a hull, barrels, pontoons, a raft of logs), sitting in the water with a shadow and a waterline.
- **A boat:** a shaped hull (bow, sheer line, stern or transom) with a waterline, the deck the angler stands on visible as a surface, attachments (motor, mast, canopy) fixed to something.
- **A treehouse:** beams and braces into the trunk and branches, a tree big enough to carry it.
- **Magic (Starfall, Olympus):** clearly intentional: a landmass with thickness and strata, or clouds that wrap round a base with thickness.

## 2. Ground
- The ground is continuous: a bank that meets the water, or a quay or wall that runs off the screen's edge into the land. Never a patch of grass or a wedge that stops in the air.
- Each home is drawn inside its stored picture (`x=-4` to `HF.pw()*1.14`). Ground that must reach further belongs to the scene file, or ends inside the picture as a natural bank, never as a straight cut.

## 3. Proportions (judged against the angler: `a = 84*HF.sc()`)
- A door is 1 to 1.1 `a` tall and about 0.4 to 0.5 `a` wide. A window is about 0.3 to 0.4 `a` wide.
- A one-storey wall is at least 1.2 `a` to the eaves, and a storey and a half about 1.45 `a`.
- A roof is not taller than the wall it sits on, unless the building is meant to be that way (thatch, a mansard), and then on purpose.
- A deck is thick enough to look like it carries the building. On a narrow phone, openings shrink with the wall so stone stays between them.

## 4. The water line (shared code: `hfFinish` in `cv_homefmt.js`, run on every format home)
- Under the surface, everything takes the water's colour and fades away within the depth that water lets you see (`HF_CLEAR`: clear tropical water deep, murky or dark water at once). Nothing is drawn on to the bottom of the screen, and no coloured box is laid over it.
- Every home reflects: the home above the water line, flipped in thin strips, shifted by the ripples, fading with depth, behind the supports.
- Homes that float in the sky or on clouds set `under:false`.
- A home drawn by its scene file (Maplewoods) follows the same rule in its own code.

## 5. Depth order
Far landscape → water behind → the back of the structure → its front face → the water in front → reflections. Anything standing in the water has its feet below the horizon line (`hz`), never on it.

## 6. Materials and detail
- Simple readable shapes in the game's own style. Stone in courses of varied length and tone, darker and wet toward the water. Timber with visible beams and joints.
- Fix the silhouette first. Never hide a poor shape with decoration.

## 7. Performance
- All of this is drawn into stored pictures (the scene's `land`, the home's `hfPaintCache`). Only moving things are drawn per frame.
- A redraw of a stored picture stays under 5 ms. Measured per group, on PC and at phone size.

## 8. Every group shows
Before and after pictures (day, night, phone), what changed in the structure, proportions checked, ground and foundations checked, the water line checked, speed, and anything still open. Codex reviews it, the checks run, and it goes to the test builds with a picture page. No building is finished until the director has looked at it.
