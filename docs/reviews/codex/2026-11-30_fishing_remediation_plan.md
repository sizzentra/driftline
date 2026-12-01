# Fishing audit: prioritized remediation plan (2026-11-30, for the director's approval)

**Nothing here is built yet.** Finding numbers refer to `2026-11-30_fishing_audit_comparison.md` (B = both, C = Claude only, F = Codex only; G1 is new, found while checking Fighter's Grip). Every fix that gets built also gets a regression test (`__qa` in `bn_qa04.js`) where practical, a check of the connected systems, and a Codex review (fishing is CRITICAL: up to three rounds).

Column key: **Impact** = how much a player notices. **Ease** = how big the fix is. **Risk** = regression risk. **Changes gameplay?** = whether it changes how the game plays compared with today (beyond fixing something that is plainly broken).

**Status (2026-11-30, night):** Batches 1, 2 and 3 are built and published to the test builds (Batch 3 measured B10 as no problem: about 0.1 ms of a 2.85 ms frame); left: the decisions list. Earlier: Batch 1 and Fighter's Grip / Grappler option A + D are **built on the test copies** (approved: "yes build both"), with regression tests and two Codex rounds (`2026-11-30_fishing-batch1.md`). Not committed or published. New from the Codex rounds: **DL-11** (a swallowed fish can push the catch count past a Lucky Charm milestone, skipping the guaranteed rare 25th fish) joins Batch 2. **DL-05** (an oddity hooked on a sparkling cast ends the cast without its shiny) and the **Give up** wording on ranked challenges join the decisions.

## Batch 1: confirmed bugs, fix as described (built)
Each is broken against its own text or rule. Fixing it restores what the game already promises, with no new design.

| # | Problem | Impact | Severity | Ease | Risk | Changes gameplay? | Regression test |
|---|---|---|---|---|---|---|---|
| F06 | Rods page: clearing a slot shifts the shown attachments; the next clear removes the wrong one | High (Rods page) | Important | Easy (Rods page drawing only) | Low | No | Equip 3, clear slot 1, check each slot shows and clears its own item |
| B3 | Abyssal Spire pays fewer Scales than no rod on Rare trophies (avg 1.725 vs 2) | Medium | Important | Easy (one line) | Low | No (the rod only ever adds) | The rod never lowers the payout, for every rarity and trophy/shiny mix |
| B2 | A missed hotspot bite (or Trophy Weigh-in) uses up the hotspot's promised shiny | Medium | Important | Medium (where the promise is spent) | Low–medium | No | Miss a hotspot bite, the next fish on that cast is still shiny |
| B4 | Hotspot oddities and hats don't count for the hotspot feats ("oddities count") | Low | Minor | Easy | Low | No | A hotspot oddity raises `stats.hot` |
| B5 | Second Hook never fires on a predator with a swallowed fish | Low | Minor | Easy | Low | No | Twin chance forced to 100% still gives a predator twin |
| B7 | Catch card shows ×1.5 / ×2 while Leviathan, Trophy King and Haggler pay more | Low (text only) | Minor | Easy | None | No | Badge equals the multiplier used |
| F14 | Heavy Waters adds weight after size and hybrid labels are set | Low | Minor | Easy | Low | No | Labels match the final weight |
| F21 | "Personal record" can show without a new record (rounding) | Low | Minor | Easy | None | No | 1.2344 kg against 1.234 kg shows no record |
| F03 | A challenge won in its last second can pay out as a loss | Rare | Minor | Easy | Low | No | Win at the deadline pays the win |
| C3 | Market Rush gives about +26%, not the promised "true +30%" | Low | Minor | Easy (same fix pattern as qc 257) | Low | Slightly more coins in the event, as promised | Rush adds exactly 30% of the full sale multiplier |
| B9 | Feats group bonuses can carry over after loading another save | Rare | Minor | Easy | Low | No | Load a save with the same feat count but another group done |
| F13 | Path XP, Catch Surge and Second Hook twins are saved one step late; the rank-V feat arrives one catch late | Rare | Minor | Medium (landing order) | Medium | No | After a catch, the saved copy already holds the new Path XP |

## Batch 2: confirmed, but the fix changes how the game plays (your decision for each)
| # | Problem | Impact | Ease | Risk | What the fix changes |
|---|---|---|---|---|---|
| F07 + G1 | Fighter's Grip / Grappler don't do what their cards say (details and options below) | Medium | Easy–medium | Medium | Fight feel; a Feel call with Cam |
| B1 | After setting sail, the newer Paths (and the +1% per rank) work from level 1 instead of their unlock level | Medium–high for voyagers | Easy | Low | New voyages lose that early power until each Path's level, as the confirm text promises |
| C14 | You can unlock a water (it moves you) or change rods during a fight; Travel refuses until you reel in | Low | Easy | Low | Unlocking mid-fight no longer moves you; rod changes wait until the fish is landed |
| F18 | The perfect hook's 1.5 s "still" runs short while temper rises | Low | Easy | Low | Perfect hooks become a little safer (as the comment promises) |
| C9 | With strong gear, a tired fish comes in faster than the fight's documented minimum | Low | Easy | Low | Balance: yours and Cam's to decide (fix the code or the comment) |

## Batch 3: test first, then decide
| # | What to test | Why |
|---|---|---|
| B10 | Frame time of a fight with a full 24-fish aquarium on the phone test build | The cost is certain on paper (thousands of loop steps a frame); whether players feel it isn't measured. If it matters, cache the aquarium totals (medium risk). |
| B8 | Can the bait be switched between bite and hook from a menu? | If yes: the fish is rolled with the expensive bait but it isn't spent. |
| B6 | Predator swap mid-move | Old move or used second winds carry over. |
| F15 | Hunt odds for another water | They use the current water's bait and the last cast. |

## Batch 4: old or damaged saves only (low priority, safe)
- **F04:** a pre-pearl-rework save imported now keeps 2.5× Pearl Legacy.
- **F20:** a damaged save with a huge voyage count could freeze loading.

Both are small fixes inside `migrate()` steps, proven with `tools/saveprobe.ps1`.

## Decisions only (no fix until you choose)
- **Hotspot miss and the streak:** **kept as it is** (your instruction). Open question: a hotspot miss also resets the **Steady Hands** challenge, while an ordinary miss doesn't. Keep or align?
- **B11 Golden Hour / Shoal Run:** they add +100% rather than truly doubling. Either change the text to "+100% shiny chance", or make them multiply.
- **F11 Title aura:** should a titled fish receive the aura of OTHER titled fish? (Today no titled fish receives any.)
- **C17 / C18:** prismatic catches get extra XP through the shiny divisor; the title legacy (+1% coins) also raises XP. Intended?
- **C21:** predator detection by name catches some non-predators. Tag predators in the data instead?
- **C16:** the oddity snag rate treats junk like rank 1.

## Fighter's Grip and Grappler: what they say vs what they do
**What the cards say:**
- **Fighter's Grip** (attachment, 8 / 15 / 25 / 35 / 45% by tier): "Rare fish hold back less while you reel."
- **Grappler** (skill, 4% per rank, 5 ranks): "Rare fish hold back 4% less while you reel." At full rank: "Legendary and mythic surges are 30% shorter."

**What they did in the old fight:** both lowered the fish's hold-back while you reel, more for rarer fish (`c_logic.js` line 688). The cards were written for this.

**What they do in the new fight (the one players have, `FEATURE.fightFeel`):**
- They shrink `runV` (`c2_fightfeel.js` line 167): how much line a fish takes during a full run (the strongest move), and only while you ease off the reel.
- The hold-back while reeling (line 188, the `res` value) uses no gear bonus at all.
- They work on every fish, not just rare ones.
- **G1 (new):** Grappler's full-rank bonus, shorter surges, only exists in the old fight. In the new fight it does nothing.

So today, Fighter's Grip at 45% means a running fish takes 45% less line while you let go. It does nothing while you reel against it.

**Options:**

| Option | What changes | Feel change | Risk |
|---|---|---|---|
| **A. Fix the text, keep the effect** (recommended first step) | The cards say what really happens: "Fish take less line on runs while you ease off" (Grip and Grappler). Grappler's full-rank text gets a real new-fight effect from option D, or a text that matches one. | **None.** Fights feel exactly as now. | None |
| B. Fix the effect to match the card | Grip and Grappler lower the hold-back while reeling (the `res` value), scaled toward rarer fish like the old fight; the run effect goes. | Rare fish become easier to reel in for owners. Fights against rare fish get shorter. Needs a Feel test with Cam. | Medium (fight balance) |
| C. Both effects | Keep the run effect and add the reeling effect. | Biggest buff of the three. | Medium–high |
| D. Grappler's full rank in the new fight | Apply "30% shorter" to the new fight's opening surge (`surge3`) for legendary and mythic fish. | Small, only at full rank. | Low |

**My recommendation: A + D now, then B only if you and Cam want Grip to feel like the old card in play.** A keeps fishing feeling exactly as it does today while making the cards honest. D gives the full-rank Grappler bonus the effect its card already promises, in the fight players actually have. B is a real balance change, so it belongs in a Feel test.

## Suggested order
1. Batch 1 (one batch, CRITICAL review, regression tests): Rods slots first, then the Scales rod and the hotspot shiny, then the rest.
2. Fighter's Grip / Grappler: your pick of option (A + D recommended).
3. Batch 2 items you approve.
4. Batch 3 tests, then report.
5. Batch 4 with the next save-related work.
