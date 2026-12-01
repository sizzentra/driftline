# Codex review log: fishing audit fixes, batch 1 (2026-11-30)

**Task:** the 12 approved Batch 1 fixes, plus Fighter's Grip / Grappler option A + D (see `docs/CHANGE_LOG.md`, qc 310 to 323).
**Level:** CRITICAL (fishing mechanics, economy, saves). Files sent: `d3_update.js`, `c_logic.js`, `n_play.js`, `bk_events036.js`, `bs_rules05.js`, `ch_voyage.js`, `c2_fightfeel.js`; context `a3_plat.js`. `b_data.js` (two text lines) and `bn_qa04.js` (tests, 280 KB, with unrelated character-test changes) were described in the task instead, to stay under the size limit.

## Round 1 (237 s, 192,107 tokens): 9 findings

| # | Codex said | Kind | Verdict | Evidence / what I did |
|---|---|---|---|---|
| DL-01 | Moving the shiny promise to `hookIt` lets a predator's swallowed prey (rolled inside the same `rollFish`) also take the promise: one sparkling hotspot could give 2–3 shinies | confirmed_bug, **caused by my B2 fix** | **Fixed** | Correct: `n_play.js` rolls prey through `rollFish` while `G.hotShiny` is still set. Prey rolls now pass `prey:true`, and the promise skips them. Test added. |
| DL-02 | The 900 ms win callback can settle a NEW challenge if the expiry paid the first one and the player started another | suspected, made more likely by my F03 fix | **Fixed** | Correct: `chalEnd` reads `S.chal` when it fires. The callback now checks `S.chal===c`. Test added (it captures the timer, expires the first challenge, starts a second, then runs the old callback). |
| DL-03 | Trophy Weigh-in rivals all get the player's Lucky Charm "every 25th catch is rare" guarantee when the count sits at 24 | confirmed_bug (pre-existing, same code) | **Fixed** | Correct: `chooseCatch` reads `S.stats.caught`, which the simulation never advances. Rival rolls now set `G.simRoll` and skip the guarantee. |
| DL-04 | Give up during a ranked Weigh-in pays the current place | confirmed_bug (pre-existing) | **Rejected** | The rivals' weights are fixed when the event starts, so ending early pays exactly what waiting would pay for the same best fish. The player only gives up the chance to improve. No reward exploit; the button's wording is a possible design point for the director. |
| DL-05 | A hat or oddity hooked on a sparkling cast ends the cast without a shiny | design question (pre-existing: the cast always ended that way) | **Director's call** | Unchanged by this batch. Whether sparkles should guarantee a FISH on that cast is a design decision; listed in the remediation plan's decisions. |
| DL-06 | "Trophy size ×2" labels a value multiplier as size | confirmed_bug (wording, pre-existing label) | **Fixed** | Now "Trophy size: ×2 value". |
| DL-07 | The new Grip / Grappler text also seems to promise less line on the opening surge, which they don't touch | confirmed_bug (wording, from my option A text) | **Fixed** | Both texts add "(not the opening surge)". Values unchanged. |
| DL-08 | The catch card's sale price is computed before the feat check, so a catch that completes the Collection group shows the old price | suspected | **Rejected for now** | True but very rare (only the one catch that completes a group). The price shown is what it was when caught; the Cooler and the sale always use the current price. Not worth reordering the card for. |
| DL-09 | Simpler: apply Market Rush once at the bonus owner instead of re-running the sale bonus with a re-entry flag | recommendation | **Rejected** | That would move the event's rule into the core `bonus()` in `c_logic.js`, against the one-owner rule (events live in `bk_events036.js`). The second pass only runs for the sale bonus while the event is live; the cost is negligible. |

Codex was right about the two side effects of my own fixes (DL-01, DL-02). Neither was caught by my tests, which now cover both.

## Round 2 (176 s): the round-1 corrections confirmed; 5 new points
| # | Codex said | Verdict | Evidence / what I did |
|---|---|---|---|
| DL-10 | A missed hotspot bite resets the Steady Hands challenge, though its rule says only a hooked fish that gets away resets it | **Director's call** | Real inconsistency, but it is the open question in the remediation plan (the director keeps the hotspot behavior unless he approves a change). Unchanged. |
| DL-11 | Swallowed prey raise the catch count past a Lucky Charm milestone (23 to 25), so the guaranteed rare 25th fish can be skipped | **Deferred to the plan** | Real and pre-existing; a fix needs new saved state (a carried-over guarantee). Added to the remediation plan, not this batch. |
| DL-12 | The last Treasure Dive oddity's challenge progress waits for the 900 ms payout before it is saved | **Fixed** | `chalProgress` now saves at once in both branches. |
| DL-13 | Weigh-in rivals still get a live missed strike's Second Bite rarity boost | **Fixed** | The rival simulation also sets `G.missN=0` (restored afterwards). |
| DL-14 | The test helper `__forceCatch` rolled explicit prey without `prey:true` | **Fixed** | It passes `prey:true` now. |
| DL-15 | The new Grip text is wrong in the Old fight mode | **Rejected** | The Old fight only exists behind the test builds' New/Old switch; players always have the new fight, which the card now describes. |

**Stopped after round 2:** the round-2 fixes are one-line and covered by the existing checks; a third round would only re-read the same code. Total Codex use for this batch: about 380k tokens over two rounds.
