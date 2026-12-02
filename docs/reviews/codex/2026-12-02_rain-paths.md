# Codex review: rain as drawn paths on phones (qc 358), 2026-12-02

Level: critical (performance). Files: src/d_draw.js, src/a3_plat.js, src/mobile/perf_round6.js.

## Round 1 (2026-12-02_015620_970782_critical_r1.json)
- DL-01 (minor): the paths used one width per band; a stamped streak's width follows its length. **Fixed:** two paths per band (short and long drops), each with the width of its length group.
- DL-02 (minor): the phone branch left `lineCap` as 'butt' and relied on the incoming `globalAlpha`. **Fixed:** `globalAlpha` set to 1 before stroking, `lineCap` put back to what it was on entry, for both branches.
- DL-03 (minor): where two drops of one band cross, one stroke paints their overlap once, while two stamps blend twice. **Checked, kept:** pictures of Stonebrook rain, Midnight Deep storm, Saltmarsh rain at night: mean difference 0.04 to 0.06 of 255, largest single pixel 14 to 26, no pixel changed by more than 24 out of 255 except those few crossings (0.000% of the picture). Splitting overlaps out would bring back the cost the change removes.
- DL-04 (recommendation): the drop geometry and culling were written twice. **Fixed:** one pass over the drops serves both renderers; only the drawing call differs.

After the fixes, measured again on the Android build (5 rounds each, middle value): Stonebrook rain 1.98 against 3.79 ms, Saltmarsh rain 1.28 against 2.49, Willow Pond storm 1.58 against 3.23, Midnight Deep storm 1.93 against 3.57.

## Round 2 (2026-12-02_015943_e86194_critical_r2.json)
Verdict: minor issues. The PC branch keeps the sprites' order, opacity, sizes and culling; the phone branch's fixes confirmed. DL-05 (comments still said three strokes): **fixed** in `a3_plat.js` and `mobile/perf_round6.js`. No third round needed.
