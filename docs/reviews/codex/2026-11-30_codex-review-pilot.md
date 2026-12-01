# Codex review log: pilot (2026-11-30)

**Task:** the review tool itself (`tools/codex_review.ps1`, `tools/codex_review/prompt.md`, `tools/codex_review/schema.json`). No game code.
**Level:** STANDARD (new tooling that handles secrets; one round).
**Codex:** CLI 0.172.0, model gpt-6.2-sol, signed in with ChatGPT (Plus), read-only sandbox, no API key. Round 1 took 37 s and 37,548 tokens.
**Raw result:** `2026-11-30_194259_r1.json`.

## Round 1: findings and verdicts

| # | Codex said | Severity | Verdict | What I did / why |
|---|---|---|---|---|
| F1 | The task text, the previous-round log and SYSTEMS_MAP.md went out without redaction; `-Previous` accepted any file | critical | **Fixed** | Every input now goes through the same redaction. `-Previous` must be a `.md` log in `docs/reviews/codex/`. |
| F2 | Gift-code redaction depended on exact formatting (one line, single quotes) and could miss the code in the diff | critical | **Fixed** | The script now reads the codes from the two gift files (current and committed versions, any formatting) and replaces them as plain text everywhere, encoded and decoded. Before sending, it checks the finished prompt and refuses if a code is left (fail closed). If it can't find the codes at all, it refuses. |
| F3 | `./site/...` or `..\` paths slipped past the filters | important | **Fixed** | Paths are made repository-relative from their full path before filtering; a path outside the repository is refused. Tested: `./site/next/pc.html` is skipped, `../outside.txt` is refused. |
| F4 | Usage-limit detection searched the whole log, which echoes the prompt (and the prompt quotes this script), so any failure could be reported as "limit reached" | important | **Fixed** | The echoed prompt is cut out of the log first, and only Codex's own error lines can trigger exit 3. The token count is read the same way (it showed 0 before, for the same reason). |
| F5 | Deleted files were dropped from the diff | important | **Fixed** | Deleted files are now in the diff and in the task list; only the file copy is skipped. |
| F6 | The script's normal output isn't pure JSON | important | **Rejected** | The reader of this output is Claude, who reads text; the exact JSON is saved to `docs/reviews/codex/<stamp>_r<N>.json` for anything that needs to parse it. Making the output pure JSON would make every review harder to read for no gain. |
| F7 | Two reviews started in the same second would share a folder | important | **Fixed** (cheap) | The review folder name now has a random part and is never reused. |

## Not checked by Codex
How the script behaves when it actually runs on Windows PowerShell 5.1 (Claude ran it: the dry runs and the refusals above). Codex couldn't run anything: in this setup every command it tries is blocked, so all material goes into its prompt.

## Outcome
Six of seven findings were real and are fixed; one is rejected with the reason above. The rules allow one round at the STANDARD level, so there was no second Codex round. Claude re-tested the fixes with dry runs.
