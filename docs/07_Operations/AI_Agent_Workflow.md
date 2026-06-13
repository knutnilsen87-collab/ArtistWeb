---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# AI Agent / Codex Workflow

## Before coding
1. Read `00_START_HERE/CODEX_MASTER_BUILD_BRIEF.md`.
2. Identify exact target module.
3. Check source-of-truth docs.
4. Make smallest vertical progress.
5. Preserve private market-complete scope.

## During coding
- Keep changes scoped.
- Use typed contracts.
- Add/adjust tests.
- Do not invent external API behavior; isolate behind provider adapter.
- Prefer manual fallback if provider details are uncertain.
- Keep UI copy human-readable.

## Before claiming done
- Run relevant test/lint/typecheck.
- Validate acceptance criteria.
- Update docs if behavior changed.
- Note remaining gaps explicitly.
