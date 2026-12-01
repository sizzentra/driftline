# Driftline character system: architecture review and proposal (2026-11-30)

No code was changed for this review. The facts below were read from the code and measured in the test build.

## 1. How the angler is drawn today

Everything is drawn in code on a 2D canvas each frame. There are no image files, SVGs or sprites for the angler.

| Part | How it is made | Where |
|---|---|---|
| Body proportions per body type and sex | A table of numbers (depth, torso and leg length, arm, thigh, calf, neck, belly, back, waist, seat, chest, bust, shoulder width) | `A3BODY`, `a3Build` in `src/ct_hair.js` |
| Pose | Procedural: lean, crouch, stance and tilt per fishing state, plus two-bone inverse kinematics for arms and legs toward hand and foot targets the scene supplies (rod grip, reel crank, resting seat) | `a3Body` in `src/g_angler.js` (pose block, `a3IK`) |
| Torso | One curve-built outline whose control points are offset by the body-type numbers | `sideTorsoPath`, `sideCoatPath`, `sideFront` in `src/ak_side.js` |
| Pelvis | One curve-built shape between the torso and the thighs | `a3Body`, `src/g_angler.js` |
| Arms | One tapered outline per arm through shoulder, elbow and wrist | `a3Arm`, `src/g_angler.js` |
| Legs | Tapered tubes with round ends, hip to knee to ankle | `a3Limb`, `src/g_angler.js` |
| Hands | Small drawn palms with a thumb; fingers over the rod are drawn after the rod | `a3Hand`, `a3Fingers`, `src/g_angler.js` |
| Head, face, eyes, mouth, brows, nose, beard, glasses | Drawn in a "head space" anchored to the neck | `src/g_angler.js`, `src/cl_faces.js`, `src/bg_angler036.js`, `src/d4_style.js` |
| Hair (25 styles) | One parametric system: an outline around the skull with volume, plus extras (ponytail, buns, braid) | `src/ct_hair.js` |
| Hats (58) | Drawn in head space on their own layer, then lit | `drawHat` (`src/d_draw.js`, `src/ak_side.js`, `src/l_wear.js`), `a3HatLayer` |
| Outfits (27) | 26 side-view outfit functions that fill inside the torso outline (clipped), place buttons and zips with `sideFront`, color the sleeves (`a3Sleeve`) and legs (`a3Legs`); coats use their own coat outline | `src/ak_side.js`, `src/ah_fabric.js` (fabrics), `drawOutfit3` (`src/g_angler.js`) |
| Shoes (28), neckwear (18), back items (25) | Drawn at ankle, neck and back anchors | `a3Shoe` and `a3Back` (`src/ak_side.js`, `src/l_wear.js`), `a3Neck` (`src/ak_side.js`) |
| Glow effects on cosmetics | Read anchor transforms the body stores each frame (`A3FXP`) | `src/cb_wearfx06.js` |
| Lighting | The figure is drawn to an off-screen canvas, then a rim light, a water glow and soft volume are composited | `drawAngler3`, `src/g_angler.js` |

**Drawing order:** back item, far leg, pelvis, near leg and shoes, back hair, far arm, torso and outfit, belt, neck and neckwear, head, face, front hair, brows, hat layer, near arm and hand, beard, then the lighting passes and glow effects.

**Who draws the angler:** 13 places (the fishing scene, Wardrobe, shop and Tide Pass previews, Boardwalk, boards and more). All go through `drawAngler3`.

**Cost now (measured):** 0.45 ms per draw at PC fishing size, 0.9 ms at phone size, 1.2 ms in the Wardrobe. Phones redraw the lit picture at most every 33 ms.

## 2. How tightly body and clothing are coupled

- **Tightly at the torso.** All 26 side outfits fill inside `sideTorsoPath` and position details with `sideFront(y)`, the torso's front edge. Change the torso and every outfit follows, which is good for consistency, but no garment has an outline of its own (the cause of the "painted on" look).
- **Loosely everywhere else.** Hats, hair, face, glasses and beards live in head space. Shoes sit at the ankles, neckwear at the neck, back items at the back anchor. These would survive a body change untouched.
- **The weak point:** the body shapes come from numbers applied to curve control points. There is no place to put an approved drawing; every visual change is a code edit, which is why eight rounds converged slowly.

## 3. The options

### A. Keep improving the procedural geometry
- Quality: can reach "decent", but the ceiling is low. Shapes are made from offsets of one profile, so polish depends on someone tuning numbers by eye, and it can never reproduce an approved drawing exactly.
- Complexity: lowest. Performance: unchanged. Animation and customization: fully kept.
- Verdict: not enough for the quality bar you set.

### B. Hybrid: artist-drawn vector parts on the existing skeleton (recommended)
The current pose system (IK joints, fishing states, sitting and resting) stays. Only the shapes of the body parts are replaced by drawn vector paths.
- **How:** each body part (torso, pelvis, upper arm, forearm, thigh, shin) is drawn once as an SVG path on a template with marked anchor points (neck base, shoulder, elbow, wrist, hip, knee, ankle). The renderer places each part between its joints each frame. Canvas draws SVG path data natively (`Path2D`), so no new library is needed, and colors still come from the player's choices.
- **Clothing:** day one, all 27 outfits keep working, because the drawn torso becomes the clipping outline exactly as `sideTorsoPath` is now (the front-edge function is computed from the drawn path once, when the game loads). Then the outfits that matter most get their own drawn garment outline (collar, hem, sleeve volume), drawn per body group rather than per body type.
- **Body types:** 14 drawn body sets (7 types × 2 sexes), or fewer by drawing the extremes with matching points and blending between them (for example Slim, Average and Broad as three drawings, the rest blended).
- **Quality:** as good as the drawings. The game reproduces approved art exactly.
- **Performance:** same or cheaper than now (filling stored paths instead of computing curves).
- **Kept as is:** head, face, hair, hats, glasses, beards, shoes, neckwear, back items, glow effects, lighting, all 13 callers, the saves.

### C. Full 2D skeletal animation (Spine or DragonBones)
- Quality: highest ceiling, including mesh bending.
- Fit: poor for Driftline. The canvas runtimes have weak mesh support (good meshes need WebGL, a second renderer next to the canvas game), and Spine needs paid licences.
- Customization: every one of the 27 outfits, 58 hats, 25 hairstyles, 28 shoes, 18 neckwear, 25 back items, 17 glasses and 5 beards would have to be rebuilt as skins or attachments in the new tool: in effect a full rewrite of the character and wardrobe.
- Animation: the fishing poses would be re-animated in the tool.
- Mobile: workable with WebGL, but adds weight and a second pipeline.
- Verdict: too large for the problem; it replaces systems that already work.

### D. Pre-drawn raster images (PNG layers)
- Recoloring for the player's colors needs tinting tricks; sharpness suffers between the 40-pixel fishing size and the large Wardrobe size; every body type × outfit multiplies the image count. Not recommended.

## 4. Comparison

| | A. Procedural | B. Vector parts on skeleton | C. Skeletal tool | D. Raster |
|---|---|---|---|---|
| Visual quality | Low ceiling | As good as the drawings | Highest | Good, blurry when scaled |
| Implementation | Smallest | Medium | Very large | Large |
| Performance | Fine | Fine or better | Needs WebGL | Memory-heavy |
| Animation kept | Yes | Yes (same skeleton) | No, redone | Partly |
| Customization kept | Yes | Yes (outfits clip as now) | Rebuilt | Hard (recolor) |
| Maintainability | Numbers in code | Drawings plus a small renderer | Tool plus runtime | Many files |

## 5. Can the current system be improved, or is it limiting?

The engine is not the problem: it's fast, flexible and every customization works through it. The authoring method is the limit. Shapes defined by numbers can't match an approved drawing, so each round fixes one area and disturbs another. Replacing only the shape source (option B) removes that limit and keeps everything that already works.

## 6. Files each approach changes

- **B (recommended):**
  - New `src/cz_bodyart.js`: the drawn part paths and anchors, plus the loader that computes the clipping outline and front edge.
  - `src/g_angler.js`: `a3Body` torso, pelvis, arm and leg drawing switched to placing drawn parts.
  - `src/ak_side.js`: `sideTorsoPath`, `sideCoatPath`, `sideFront` read the drawn data.
  - `src/ct_hair.js`: `A3BODY` / `a3Build` point to the drawn sets.
  - `src/ah_fabric.js`: sleeve fabrics clip to the drawn arms.
  - `build.ps1`: adds the new file.
  - `src/bn_qa04.js`: tests check the drawn parts and anchors.
  - A converter script, `tools/svg2parts.ps1`: SVG to path data.
  - Untouched: hair, hats, faces, shoes, neckwear, back items, glow effects, lighting and the 13 callers.
- **C:** a new runtime library, a new asset pipeline (atlas plus skeleton files embedded in the single-file build), a rewrite of `drawAngler3` and every wardrobe item as skins: effectively all the files in section 1.
- **A:** the same files as the last eight rounds.

## 7. Using outside artwork

- **SVG artwork, yes, directly.** Made in Illustrator, Inkscape, Affinity or Figma, with one named group per body part and small anchor markers. A converter script extracts each path and its anchors into the game's data file. The artist works from a template I'd prepare: scale, anchor positions, the side-view rules, and the parts list.
- **Raster or AI images (like the ChatGPT mockup), only as reference.** They can't be used directly. Someone has to redraw them as vector shapes. I can trace by hand, but that is close to what the last eight rounds did, so the real quality jump comes from a human vector artist's drawings.

## 8. Recommendation

**Option B: drawn vector body parts on the existing skeleton**, in phases, each approved before the next:

1. **Template and spec.** A drawing template with anchor points, the parts list, the scale, and the do's and don'ts for the side view, plus the converter script. No game change yet.
2. **Average Man and Woman.** Their parts drawn to the template, the part renderer built, all 27 outfits working through clipping, shown in the same comparison sheets as before. This proves the pipeline.
3. **The other body types.** Either drawn, or blended from a few drawn extremes.
4. **Garment outlines** for the outfits that matter most, per body group.
5. **Wardrobe relaxed pose, fishing poses, sitting on all 20 waters, full tests.**

**The one decision that is the director's:** who draws the vector parts.
- A hired 2D vector artist working from the template: best quality, costs money.
- The director or a friend: free, depends on skill.
- Claude by hand: free, but closest to the current limit.
