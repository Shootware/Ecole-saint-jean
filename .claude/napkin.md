# Napkin — MonCollege Project Runbook

*Curated knowledge base for this repo. Not a session log — only recurring high-value guidance with explicit "Do instead" actions.*

---

## 1. Execution & Validation

**[2026-11-29] Next.js App Router patterns differ from Pages Router**  
Do instead: Read `node_modules/next/dist/docs/` or use `/nextjs-turbopack` skill before writing App Router code.

**[2026-11-29] Hallmark CSS requires specific tokens structure**  
Do instead: Use `/hallmark` skill and reference `hallmark-tokens.css` + `hallmark-base.css` before custom styles.

---

## 2. Shell & Command Reliability

**[2026-11-29] Windows PowerShell vs Bash differences**  
Do instead: Use `Bash` tool for POSIX commands; `PowerShell` tool for Windows-specific. Never mix in one command.

---

## 3. Domain Behavior Guardrails

**[2026-11-29] Fullstack + Content creator profile → reuse existing skills**  
Do instead: Check `.claude/skills/` first (react-patterns, seo-content, remotion-video-creation, etc.) before writing new code.

**[2026-11-29] Ponytail mode active — minimal complete solutions only**  
Do instead: Apply ladder logic (stdlib → native → installed dep → one-liner → min+test) before adding abstractions.

---

## 4. User Directives

**[2026-11-29] User prefers French communication**  
Do instead: Reply in French unless technical terms are clearer in English.

**[2026-11-29] User wants skill purpose explained before install**  
Do instead: Always fetch + summarize GitHub repo before installing any skill.

---

*Cap: 10 items per category. Re-prioritize each session. Merge duplicates. Remove stale.*
