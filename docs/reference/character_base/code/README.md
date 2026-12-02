# Character work, set aside (2026-12-01)

Paused for its own patch (director: "characters are going to need their own giant patch"). Nothing here was ever in the game.

- `character_work.patch`: the uncommitted changes to `src/ak_side.js`, `bn_qa04.js`, `cl_faces.js`, `ct_hair.js`, `g_angler.js`: the round 8 character redesign (body-type controls, hands, hairstyles, wider outfits) and the base-body prototype behind `look.base` (the version measured from `../chatgpt_colour_map.webp`). Restore with `git apply docs/reference/character_base/code/character_work.patch` (checked to apply cleanly on commit of 2026-12-01); if the files have changed since, the full copies are in `files/`.
- `tools/`: the SVG template, validator and its tests (Gate 1 of the drawn-art plan, `docs/reviews/character_template_spec.md`).
- Known: the round 8 QA test "C32 hair" failed (high ponytail above the sailor hat).
