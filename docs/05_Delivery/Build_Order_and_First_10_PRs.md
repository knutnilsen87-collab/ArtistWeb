---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Build Order and First 15 PRs

## PR 1 — Repo and app foundation
Create app structure, TypeScript, Tailwind, lint/test setup, env example, base layout.

Acceptance:
- app runs locally
- public and admin route shells exist
- theme tokens loaded

## PR 2 — Database schema and seed data
Add Prisma/Postgres schema for artists, releases, media, tracks, campaigns, jobs, analytics.

Acceptance:
- migrations run
- Echo Groove seed artist exists
- all core tables have artist_id where required

## PR 3 — Public Echo Groove homepage shell
Implement public homepage from seeded artist/theme data.

Acceptance:
- homepage renders on desktop/mobile
- no hardcoded theme outside token/config layer

## PR 4 — Authenticated admin dashboard
Add auth, admin shell, dashboard cards, next action placeholder.

Acceptance:
- protected admin route
- dashboard displays active release placeholder

## PR 5 — Release create/edit
Add release creation, metadata form, autosave, release list.

Acceptance:
- create draft
- edit/save fields
- status remains draft

## PR 6 — Media upload
Add signed upload flow for audio and cover art.

Acceptance:
- drag/drop and file picker work
- media asset records created
- release can attach cover/audio

## PR 7 — Release preview and publish
Add public release page, preview link, publish/unpublish.

Acceptance:
- draft preview works in admin
- published release visible publicly
- unpublish hides public release

## PR 8 — Audio player
Add public player and admin audio preview.

Acceptance:
- play/pause works
- active track state works
- player is keyboard accessible

## PR 9 — Readiness score and checklist
Implement readiness calculation and next best action.

Acceptance:
- score updates from missing/completed items
- dashboard shows next action

## PR 10 — Render job model and worker skeleton
Add job table, worker app, queued/processing/completed/failed flow.

Acceptance:
- test job can run
- failed job stores human error

## PR 11 — Promo template v1
Add one 9:16 promo template using cover, title, artist, audio/waveform placeholder.

Acceptance:
- render produces asset
- preview available
- retry works

## PR 12 — Promo pack formats
Add 1:1 and Story outputs plus ZIP download.

Acceptance:
- promo pack includes clear filenames
- can download manually

## PR 13 — Caption/hashtag assistant
Add platform caption generation UI and saved caption sets.

Acceptance:
- captions created for Instagram/TikTok/YouTube
- modes work
- explanations shown

## PR 14 — Social manual provider
Add social launch cards, manual complete, external URL, manual metrics.

Acceptance:
- copy/download/mark posted flow works
- provider failure is not needed to complete launch

## PR 15 — Analytics dashboard
Add event tracking, smartlink clicks, release analytics, recommendation panel.

Acceptance:
- core events recorded
- dashboard shows release funnel
