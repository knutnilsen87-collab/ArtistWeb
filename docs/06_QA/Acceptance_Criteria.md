---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Acceptance Criteria

## Website
- Public landing page renders correctly on mobile and desktop.
- Latest releases display from database.
- Player can play/pause selected track.
- Active release card visually indicates playback.
- Release pages are accessible by slug.
- Smartlink pages track outbound clicks.

## Admin
- Admin can upload audio and cover-art via drag/drop or file picker.
- System creates release draft.
- Admin can edit metadata with autosave.
- Admin can preview release page before publishing.
- Admin can publish/unpublish release.
- Readiness score updates based on missing/completed items.

## Promo
- System generates at least one 9:16 video with uploaded cover and release metadata.
- System generates 1:1 and Story outputs.
- Admin can preview generated promo assets.
- Admin can download promo pack.
- Failed render jobs show clear status and retry.

## Captions/Trend
- System generates platform-specific captions and hashtags.
- Trend mode can be selected.
- High-risk/irrelevant tags can be filtered.
- Recommendation explanation is visible.
- Caption can be edited and approved.

## Social
- Each target platform has a social launch card.
- Manual fallback works without provider API.
- Admin can copy caption and download asset.
- Admin can mark as posted and add external URL.
- Failed provider publish does not block website release.

## Analytics
- Website page views are tracked.
- Smartlink clicks are tracked.
- Promo pack downloads are tracked.
- Manual social metrics can be added.
- Release analytics dashboard shows useful summary.
