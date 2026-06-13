---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Codex Task Graph

## Critical path
```text
repo setup
→ db schema
→ auth
→ seed artist
→ release create
→ media upload
→ public release page
→ publish/unpublish
→ audio player
→ render job system
→ promo render
→ promo pack
→ captions
→ social manual workflow
→ analytics
→ polish/DoD
```

## Parallelizable tasks
- Public theme components.
- Admin layout components.
- Analytics event schema.
- Caption prompt templates.
- Promo template design.
- Test data factories.
- Documentation updates.

## Do not parallelize before contracts exist
- Provider adapters.
- Render worker.
- Release state transitions.
- Media storage.
- Analytics recommendations.

## Every Codex task should include
- files touched
- exact behavior changed
- test/QA command
- acceptance criteria
- rollback notes
