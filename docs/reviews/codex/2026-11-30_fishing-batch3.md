# Codex review log: fishing audit, batch 3 (2026-11-30)

**Task:** B8 no bait change from the bite to the landing (`lineBusy`), B6 one per-fish fight reset (`ffFishReset`) used by a new hook and the predator swap, F15 another water's odds read from that water with a middle cast. Measured and left unchanged: B10, `bonus()` costs about 0.1 ms of a 2.85 ms fight frame with a full 24-fish aquarium (5 calls a frame, 0.02 ms each, this PC; about 8x on an iPhone is still under 1 ms), not worth a cache and its upkeep.
**Level:** CRITICAL. Round 1: 132 s, 155,586 tokens.

| # | Codex said | Verdict | What I did |
|---|---|---|---|
| B6-1 | The swap left the old move's cue (`G.ev`) and an open "Pull now!" window (`G.ppw`) | **Fixed** | `ffFishReset` clears both |
| B6-2 | The prey's opening surge (`G.surge3`) could stack with the predator's line strip | **Fixed** | `ffFishReset` clears it; `ffInit` still creates it for a new hook |
| F15-1 | Other-water odds still took a missed bite's Second Bite boost from here | **Fixed** | `catchOdds` sets `G.missN=0` while reading another water, then puts it back |
| B6-3 | The predator's first fight update used the prey's stats | **Fixed** | `fightNew` reads `G.fish` after the swallow step |

Stopped after round 1: the four fixes are small and covered by the batch 3 regression test.
