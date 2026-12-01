# Fishing system audit: Claude vs Codex (2026-11-30)

**Audit only. No game code changed, nothing committed or published.**

## How it was run
- **Same scope for both:** `n_play.js`, `c_logic.js`, `c2_fightfeel.js`, `d3_update.js`, `cf_foods.js`, `bl_hunts04.js`, `cg_paths.js`, `ch_voyage.js`, `bc_voyage036.js`, `bs_rules05.js`, `bk_events036.js`. Context only: `a3_plat.js`, `b_data.js`.
- **Claude:** a separate Claude worker that had not seen Codex's results. It read the files directly and could look up other files to confirm a path. 22 findings in 12 minutes, about 350,000 Claude tokens (Max plan). Report: `2026-11-30_fishing_audit_claude.md`.
- **Codex:** CLI 0.172.0, high effort, read-only. It got the files in its prompt (507 KB, gift codes redacted) and could open nothing else. 23 findings in 7.8 minutes, 206,667 tokens (ChatGPT Plus). Raw: `2026-11-30_195511_7f2036_audit_r1.json`.
- **Then I (Claude, lead) checked the findings against the code:** every Codex finding except F15, F16, F17 and F23 (taken on its evidence), and the Claude-only findings by spot check. **Confirmed** below means I followed the code path myself. **Probable** means the evidence is convincing but I didn't trace every step. **Needs testing** means it depends on runtime behaviour that reading the code can't settle.
- Severity: **important** = players would notice; **minor** = small but real. Neither audit found anything critical (no save loss, no crash).

## 1. Found by both (12)
| # | Claude / Codex | File, function | Severity | Status | Problem and player impact | Correction (regression risk) |
|---|---|---|---|---|---|---|
| B1 | C1 / F01 | `cg_paths.js` 70–97, `pathChosen` | important | **Confirmed** | After setting sail, the newer Paths (Thrifty, Mythic Heart, Pathfinder, Show Tank...) and the +1% per path rank work from level 1. The game text says a path "works again once you reach its level", and `spec()` does check the level. Path XP also keeps growing below the unlock. Gives new-voyage players free power. | Filter `pathChosen()` by `S.lvl >= tier.lvl` for effects and XP, and keep the saved choices (low risk; players lose that early power until the level). |
| B2 | C4 / F09 | `n_play.js` 74 | important | **Confirmed** | A sparkling hotspot's promised shiny is used up when the fish is rolled at the bite, so missing the first bite loses it. The Trophy Weigh-in rival simulation also uses it up. | Use the promise up when the fish is hooked; simulate rivals without touching live state (low). |
| B3 | C5 / F08 | `c_logic.js` 366–367 | important | **Confirmed** | The Abyssal Spire (Scales chance) pays fewer Scales than no rod on a Rare trophy: always 2 without the rod, on average 1.725 with it (1 Scale about 27% of the time). It stays behind until about rod level 7. | Keep the rounded base, and roll only the rod's extra part (low). |
| B4 | C6 / F19 | `c_logic.js` 304–306, 347 | minor | **Confirmed** | Oddities (and hats) caught in a hotspot never count for the hotspot feats, though the feat text says "oddities count". | Record the cast's hotspot state for every catch kind (low). |
| B5 | C8 / F12 | `ch_voyage.js` 92 | minor | **Confirmed** | The Second Hook relic never fires on a predator that swallowed a fish: it looks at the last cooler entry, which is the swallowed fish. | Pass the main catch's cooler entry (low). |
| B6 | C10 / F17 | `n_play.js` 58 | minor | **Probable, needs testing** | When a predator swallows the hooked fish, part of the old fight carries over. Claude found used Second winds; Codex found the active move and warning. | One clean "new fish" reset that keeps the line position and the strip (medium: touches the fight). |
| B7 | C12 / F22 | `c_logic.js` 368–369 | minor | **Confirmed** | The catch card shows fixed ×1.5 / ×2 badges while the Leviathan, Trophy King and Haggler paths pay more. The text is wrong; the rewards are right. | Build the badge from the multiplier actually used (low). |
| B8 | C13 / F16 | `c_logic.js` 328–329, `cf_foods.js` 28 | minor | **Needs testing** | Bait can be switched between the bite and the hook: the fish was rolled with the costly bait, but the bait actually spent is the one now selected (so none is spent if you switch to worms), and the favorite-food discovery reads the new one. Depends on whether the menus allow it during a bite. | Store the bait used in the cast (low). |
| B9 | C15 / F05 | `bs_rules05.js` 12–14 | minor | **Confirmed** | The Feats group bonus cache only notices a change in the NUMBER of feats, so loading another save with the same count keeps the old group bonuses. | Clear the cache when the save changes or a feat is earned (low). |
| B10 | C2 / F23 | `c_logic.js` 133–143, `n_play.js` 13 | important (cost) | **Needs testing** | `bonus()` has no cache: every call rebuilds every aquarium fish's bonus list and rescans the tank for title auras. A fight calls it 4–5 times a frame, so a full 24-fish tank runs about 2,900 loop steps and hundreds of throwaway objects per frame. Phone frame time not measured. | Cache the aquarium totals and clear the cache when the tank or a buff changes (medium: every bonus reads it). Measure first. |
| B11 | C20 / F10 | `bk_events036.js` 17, 66 | minor | **Your call** | Golden Hour (and Shoal Run) adds +100% to the bonus. With other shiny bonuses that is less than the "twice as common" the event says. It matches the "increased" (additive) stacking you chose for the passives review. | Either multiply, or change the text to "+100% shiny chance". Design decision, not a bug. |
| B12 | C11 / F02 | `c_logic.js` 344, 615; `bk_events036.js` 131 | minor | **Disputed (see 4)** | Missing every try at a hotspot ("baited") breaks the catch streak and resets the Steady Hands challenge; an ordinary missed bite does neither. | See section 4. |

## 2. Found only by Claude (10)
| # | File | Severity | Status | Problem | Correction (risk) |
|---|---|---|---|---|---|
| C3 | `bk_events036.js` 18, 65 | minor | **Confirmed** | Market Rush gives about +26%, not the "true +30%": its formula leaves out the Pets-group sell doubling, path ranks and Sea Glass (the same kind of bug as qc 257). | Compute it from every bonus step except the events one (low). |
| C7 | `ch_voyage.js` 87–88 | minor | Probable | Catch Surge is skipped when the streak reaches its milestone on an oddity or hat. | Check the milestone for every catch that raises the streak (low). |
| C9 | `c2_fightfeel.js` | minor | Probable | With strong gear a tired fish comes in faster than its comment's minimum (a common in 1.9 s, not 3 s). | Clamp to the documented minimum, or fix the comment (balance: yours and Cam's). |
| C14 | `e_ui.js` 313; `d3_update.js` 706, 709 | minor | **Confirmed** (code), effect needs testing | Unlocking a water moves you there mid-cast or mid-fight (Travel refuses until you reel in), and rods and attachments can be changed mid-fight. | Apply Travel's rule to unlocking; refuse rod changes while a fish is on (low). |
| C16 | — | minor | Probable | The oddity snag rate treats junk (tier 0) like tier 1. | See Claude's report. |
| C17 | — | minor | Probable | Prismatic shinies get extra XP through the shiny divisor. | See Claude's report. |
| C18 | `n_play.js` | minor | Probable | The title legacy (+1% coins per title) also raises XP; the text says coins. | Check the text against the intent. |
| C19 | `d3_update.js` | minor | Probable | The every-rod attachment list isn't de-duplicated. | De-duplicate (low). |
| C21 | `n_play.js` 22 | minor | Probable | Predator detection by name catches non-predators (substring match). | Match whole words or tag predators in the data (low; changes which fish swallow). |
| C22 | several | — | Recommendation | Five small maintainability points. | See Claude's report. |

## 3. Found only by Codex (11)
| # | File, function | Severity | Status | Problem and player impact | Correction (risk) |
|---|---|---|---|---|---|
| F06 | `d3_update.js` `rodAtts` 495, slots 519, action 709 | important | **Confirmed** | Clearing an attachment slot shifts the display: the list on screen hides the empty slot, but the button edits the stored position. Clear slot 1 of three, and the screen shows the other two moved up; clearing the shown slot 2 removes the wrong attachment. **A visible bug on the Rods page that I missed.** | Draw slots from the stored positions, empty ones included (low; Rods page only). |
| F07 | `c2_fightfeel.js` 168, 189 | important | **Confirmed** | Fighter's Grip ("rare fish hold back less while you reel") and Grappler don't touch the hold-back while reeling. They only reduce line a fish takes while you ease off. **The attachment doesn't do what its card says.** | Apply them to reeling resistance; decide whether the outward effect stays (medium: fight balance, a Feel call with Cam). |
| F03 | `bk_events036.js` 58, 68 | minor | **Confirmed** (race), rare | A challenge finished in its last second can pay out as a loss: the win waits 900 ms, and the expiry tick can settle it first. | Settle the win at once; delay only the card (low). |
| F14 | `ch_voyage.js` 84 | minor | **Confirmed** | The Heavy Waters boon adds weight after trophy, hybrid range and size were decided, so a card can say "still its own size" about a fish that is now out of range. | Apply the boon before the size checks (low). |
| F18 | `c2_fightfeel.js` 106, 163 | minor | **Confirmed** | The perfect hook's "1.5 s still" runs faster while the fish's temper rises, so it can move early. | Count the opening rest in real time (low; fight feel). |
| F21 | `c_logic.js` 356 | minor | **Confirmed** | "Personal record" compares the unrounded weight with the stored rounded best, so it can show without a new record. | Compare the rounded weight (none). |
| F13 | `c_logic.js` 377, steps after it | minor (Codex: important) | **Confirmed, lower impact** | The catch is saved before the after-catch steps (Path XP, Surge, Second Hook twin) run. They are saved on the next save, and the game also saves whenever the app is hidden or closed, so a loss needs a hard kill. The rank-V feat check runs before the rank rises, so that feat arrives one catch late. | Run the steps before the final save and feat check (medium: landing order). |
| F04 | `ch_voyage.js` 105, `c_logic.js` 70 | minor | **Confirmed**, very old saves only | Importing a save from before the pearl rework keeps 2.5× too much Pearl Legacy (it counts pearls before they were scaled down). | Count the converted pearls (low; only those saves). |
| F20 | `ch_voyage.js` 109 | minor | **Confirmed**, damaged saves only | The Boon migration loops once per voyage; a damaged save with a huge voyage count could freeze loading. | Calculate it directly; cap the voyage count (low). |
| F15 | `c_logic.js` 323–325 | minor | Probable | Hunt odds for another water use the current water's bait bonus and the last cast's distance. The hunt odds shown can be off. | Pass the target water and a neutral cast (low). |
| F11 | `c_logic.js` 135 | minor | **Your call** | A titled fish receives no aura from OTHER titled fish. The comment ("lift every other fish, not themselves") can be read either way. | Decide the intent; Codex's reading is that each titled fish only skips its own aura. |

## 4. Disagreements
- **B12 (hotspot misses, C11 / F02).** Codex calls it a bug, citing the streak rule in SYSTEMS_MAP ("a streak ends only when a hooked fish gets away"). **I disagree that it's a bug:** the code does it on purpose (Cam's list #10), and the Second Bite skill exists to prevent exactly this. The SYSTEMS_MAP line is out of date. What stays open is the Steady Hands challenge: it resets on a hotspot miss but not on an ordinary miss. That looks unintended. **Your decision:** keep the hotspot penalty for the streak (and fix the rule's wording), and should a hotspot miss reset Steady Hands?
- **F13 severity.** Codex says important; I say minor, because the game saves on hide and close.
- **F11 and B11** are design calls, not bugs.
- **Codex's evidence labels were sound:** every "confirmed_bug" I traced held. One claim was ambiguous (F11), and none was wrong.

## 5. Needs testing before any fix
B6 (predator swap), B8 (switching bait during a bite: does the menu allow it?), B10 (phone frame cost with a full tank: measure on the test build), C14 (unlocking mid-fight), F03 (a deadline race, rare).

## 6. What this shows
- **Overlap:** 12 findings from both. **Each found about 10 real problems the other missed.**
- **Codex's unique finds included the two most player-visible bugs in the audit:** the Rods page slot mix-up (F06) and Fighter's Grip not doing what it says (F07). Claude's unique finds were mostly smaller calculation and text mismatches (Market Rush, Catch Surge, XP side effects) plus state checks (unlocking mid-fight).
- **Codex's limits here:** it only saw the 13 files, so cross-file questions (for example, can the menus switch bait during a bite?) stayed "suspected". Claude could open other files to settle them.
- **Cost:** Codex 207k tokens on the ChatGPT plan, about 6–7% of a 5-hour window (estimate; check `/status`). The Claude worker used about 350k tokens of Max usage.
