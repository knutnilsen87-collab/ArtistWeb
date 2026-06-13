---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Assumptions, Non-Goals and Constraints

## Assumptions
- Echo Groove is the first and only active artist in private v1.
- The owner wants the same product feel and feature coverage intended for market launch.
- Public SaaS operations are not needed yet.
- Social provider APIs may be unreliable, restricted, or require review.
- Manual download/fallback is acceptable and required.
- The product should be usable by a non-technical artist later.
- Admin should work on desktop first, with mobile review/approval support.

## Non-goals for private v1
- Public signup.
- Stripe billing.
- External customer onboarding.
- Team invitations.
- Complex role hierarchies.
- Public template marketplace.
- Fully automated trend intelligence based on unavailable/private data.
- Guaranteed auto-posting to every platform.
- Native mobile app.
- Desktop app.

## Constraints
- Must be production-quality enough for real Echo Groove releases.
- Must be future multi-artist ready.
- Must not expose provider tokens to frontend.
- Must not make public/social changes without explicit confirmation.
- Must preserve performance despite premium visuals.
- Must be clear enough for Codex to implement incrementally.
- Must support recovery from failed background jobs.
