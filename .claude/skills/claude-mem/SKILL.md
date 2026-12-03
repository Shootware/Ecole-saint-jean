# Claude-Mem — Persistent Memory for AI Coding Agents

**Version:** v17.0.2 | **License:** Apache-2.0 | **Author:** Alex Newman (thedotmack)

---

## Purpose
> "Your coding agent forgets everything between sessions. Claude-Mem remembers for it."

Eliminates the reset problem: agents re-read same files, re-ask same questions, walk back into fixed mistakes.

---

## Architecture
- **Observer agent** runs alongside your coding agent (stateful reducer, not job consumer)
- Takes notes during work → builds compact index for next session
- **Progressive disclosure**: index first, details on demand via MCP search
- **Three-step MCP search**: `search` → `timeline` → `get_observations`

---

## Key Features

| Feature | Description |
|---------|-------------|
| **Cross-session memory** | Persists context across sessions |
| **Progressive disclosure** | Index → timeline → full observations |
| **Multi-agent** | Works with 15+ agents (Claude Code, Codex, Cursor, OpenCode, etc.) |
| **Cloud sync (opt-in)** | `cmem.ai` for backup/sync across machines |
| **TeamBrain** | Shared workspace with attribution |
| **Privacy** | `<private>` tags exclude sensitive content |
| **Screenshots** | Captured by default, stored locally |
| **Configurable modes** | e.g., `code--zh`, `code--chill` |
| **My Work viewer** | Live session monitoring |
| **Auto-activation** | Runs via hooks once installed |

---

## Installation
```bash
# Via plugin (recommended)
# Or: clone into ~/.claude/plugins/claude-mem
```

---

## Napkin vs Claude-Mem

| Aspect | Napkin | Claude-Mem |
|--------|--------|------------|
| **Complexity** | Simple markdown file | MCP server + observer agent |
| **Storage** | Local `.claude/napkin.md` | Local DB + optional cloud |
| **Search** | Manual read | MCP: search → timeline → get |
| **Team sharing** | Git commit | TeamBrain (attributed) |
| **Screenshots** | No | Yes (auto) |
| **Multi-agent** | Single repo | 15+ agents |
| **Modes** | No | `code--zh`, `code--chill`, etc. |

---

## When to Use Which

- **Napkin**: Simple, local, curated runbook — "rules I keep forgetting"
- **Claude-Mem**: Full session memory, team sync, screenshots, multi-device — "everything I did last time"

**Can coexist**: Napkin for high-value curated rules; Claude-Mem for full transcript memory.
