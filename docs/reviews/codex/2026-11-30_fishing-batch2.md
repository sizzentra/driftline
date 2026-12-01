# Codex review log: fishing audit fixes, batch 2 (2026-11-30)

**Task:** B1 kept Paths work only from their fork level (`pathActive`), C14 no water move or rod change mid-fight (`rodBusy`), F18 the perfect hook's real-time rest (`G.ffMin`), DL-11 a swallowed 25th fish carries the Lucky Charm guarantee over (`S.stats.luckyOwed`). Director: "yes" to all four.
**Level:** CRITICAL (progression, the fight). Round 1: 141 s, 153,024 tokens. `d3_update.js` (the `rodBusy` guard) was described instead of sent, to stay under the size limit.

| # | Codex said | Verdict | What I did |
|---|---|---|---|
| DL-11-R1 | Rest mode lands fish with its own code and never clears the owed guarantee, so it could pay again and again | **Fixed** | `r_rest.js` clears it after a rare-or-better catch |
| F18-R1 | During the perfect hook's rest the fish could still start swimming | **Fixed** | No swim starts while `G.ffMin` runs |
| B1-R1 | The catch that reopens a Path also ranks it | **Fixed** | The landing step uses the Paths active when the fish bit |
| C14-R1 | A blocked preset switch still plays its sound and redraws without a reason | **Rejected** | `rodBusy()` already shows "Land your fish first, then change your rod."; the click sound is the shared button sound |
| B1-R2 | A saved fork key like "01" skips the level gate | **Fixed** | `pathActive` reads `SPEC_TIERS[+ti]` and needs the fork to exist |
| DL-11-R2 | A damaged save with a truthy flag gets an unearned guarantee | **Fixed** | Only `luckyOwed===1` counts |

Stopped after round 1: every fix is one line and covered by the batch 2 regression test and the existing suite.
