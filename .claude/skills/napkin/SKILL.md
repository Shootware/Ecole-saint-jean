The **Napkin** skill maintains a per-repo runbook at `.claude/napkin.md` — a curated knowledge base, not a session log. It activates every session automatically.

**Core workflow:** Read and curate the napkin first each session. Re-prioritize by importance, merge duplicates, remove stale notes, keep only recurring high-value guidance with explicit "Do instead" actions, and cap categories at 10 items.

**Entry format:** `[YYYY-MM-DD] Short rule` followed by `Do instead: concrete action`.

**Default categories** (priority-ordered):
1. Execution & Validation
2. Shell & Command Reliability
3. Domain Behavior Guardrails
4. User Directives

**What qualifies:** Frequent gotchas, user directives affecting repeated behavior, non-obvious tactics that work repeatedly.

**What doesn't:** One-off timeline notes, verbose postmortems without reusable actions, mistake logs without guidance.

**Example:** `**[2026-02-21] `rg` fails on giant expanded path lists**  
Do instead: run `rg` on directory roots or iterate files via `while IFS= read -r`.`

The napkin is a live knowledge base for future execution speed and reliability.
