# Product Backlog — Next 20 PRs

## Principle
Small vertical PRs. Each PR must include functionality, UI states, and verification.

## PR 01 — Audio Library model separation
Create/adjust data model so AudioAsset/AudioTrack are separate from Release.

## PR 02 — Audio Library UI
Build clean Audio Library list with uploaded files, statuses, and actions.

## PR 03 — Upload audio to library only
Ensure audio upload creates AudioTrack library item only; no forced release.

## PR 04 — Audio preview/player in library
Add play/preview action for uploaded audio.

## PR 05 — Metadata/title confirmation gate
Prevent generated/test-like titles from becoming public without confirmation.

## PR 06 — Publish to artist site flow
Create lightweight WebsitePlacement from AudioTrack.

## PR 07 — Frontend vinyl/player binding
Render published WebsitePlacements on public site as vinyl/player items.

## PR 08 — Unpublish / visibility controls
Allow published placements to be hidden/unpublished safely.

## PR 09 — Create release from audio
Start formal release wizard from selected AudioTrack.

## PR 10 — Track versions / stacks
Support radio edit, extended mix, club mix, instrumental, demo, etc.

## PR 11 — Artwork derivatives
Generate/use cover derivatives for vinyl label, thumbnail, smartlink, promo base.

## PR 12 — Promo rendering upgrade
Move from deterministic placeholders toward real Remotion/FFmpeg output.

## PR 13 — Smartlink module
Create dedicated smartlink pages and click tracking.

## PR 14 — Social draft polish
Improve social draft cards, manual fallback, copy/download behavior.

## PR 15 — Schedule calendar polish
Create better schedule UI and state management.

## PR 16 — Analytics event schema
Normalize all analytics events and dashboard metrics.

## PR 17 — Auth roles foundation
Define owner/manager/designer/editor/viewer permissions.

## PR 18 — Production storage abstraction
Prepare for S3/R2/Supabase Storage without breaking local dev.

## PR 19 — Human review checklist integration
Add QA checklist and status output to help verify each feature.

## PR 20 — Production hardening pass
Logging, backups, monitoring, env docs, error handling, deployment readiness.

## Verification standard for every PR
- typecheck
- lint
- tests
- build
- browser smoke
- relevant feature flow tested with real user-like interaction
- status_bundle updated
