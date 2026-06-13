---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Architecture Decisions

## ADR-001 — Private market-complete before public SaaS
Decision: Build a closed full-feature private product first.
Reason: Owner needs to feel full market-version workflow before launching.
Consequence: No public signup/billing yet.

## ADR-002 — Future multi-artist readiness
Decision: Include `artist_id` on artist-owned records from day one.
Reason: Avoid future database rewrite.
Consequence: Queries must scope by artist_id.

## ADR-003 — Manual social provider is first-class
Decision: Manual fallback is implemented before real provider automation.
Reason: Social APIs are uncertain and can fail/restrict posting.
Consequence: Product remains useful without API approval.

## ADR-004 — Separate worker for rendering
Decision: Promo rendering runs in worker, not normal web request.
Reason: Rendering can be slow and resource-intensive.
Consequence: Need job table and worker deployment.

## ADR-005 — Calm Autopilot UX
Decision: Simple Mode is default, Power Mode hidden.
Reason: Product must feel easy for non-technical artists.
Consequence: UI must prioritize next best action.
