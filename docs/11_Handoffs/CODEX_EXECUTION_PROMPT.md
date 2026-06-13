---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Codex Execution Prompt

Use this as the starting prompt for implementation.

```text
You are implementing Artist Web World / Echo Groove Launch OS v1.

This is a private market-complete product, not a public SaaS yet. Build all market-version product functions for Echo Groove private use first, while preserving future multi-artist readiness.

Core workflow:
Upload song + cover → create release draft → preview/publish release page → generate smartlink → generate promo pack → generate captions/hashtags → prepare/schedule/publish or manual fallback → track analytics → recommend reuse.

Non-negotiables:
- no accidental publish
- manual fallback always available
- provider tokens never exposed
- one primary action per screen
- release state and job state visible
- failed promo/social jobs do not break website publishing
- all artist-owned data includes artist_id
- Echo Groove specifics live in seed/theme/config, not shared components

Implement the next smallest vertical slice from the build order. Include tests or a QA checklist before marking done.
```
