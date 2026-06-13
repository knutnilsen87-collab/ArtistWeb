---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Test Plan

## Test levels
- Unit tests for domain rules.
- Integration tests for release state transitions.
- Worker tests for render job lifecycle.
- API/server action tests for mutations.
- E2E tests for core release workflow.
- Manual QA for visual/premium feel.

## Critical E2E flow
1. Login.
2. Create release.
3. Upload audio.
4. Upload cover.
5. Save metadata.
6. Preview release page.
7. Publish release.
8. Play audio publicly.
9. Generate promo asset.
10. Download promo pack.
11. Generate captions.
12. Complete manual social post.
13. View analytics.

## Regression checks
- Drafts are not public.
- Published releases are public.
- Unpublished releases are hidden.
- Promo failure does not unpublish release.
- Social failure does not fail campaign.
- Tokens are never exposed.
- Manual fallback always available.
