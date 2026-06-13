---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# PRD — Product Requirements Document

## Product
Artist Web World / Echo Groove Launch OS.

## Version
Private market-complete v1.

## Problem
Music releases require many disconnected tasks: web page updates, smartlinks, promo videos, captions, hashtags, social publishing, asset download, and analytics. This creates friction and inconsistency.

## Target user
Primary: Echo Groove owner/admin.
Secondary later: independent artists, producers, DJs, small labels, artist managers.

## Product promise
Upload one release and receive a complete, polished launch package.

## Core product pillars
1. Artist Website Engine
2. Release Cockpit
3. Promo Engine
4. Trend/Caption Assistant
5. Social Publishing/Fallback Layer
6. Smartlink Engine
7. Analytics Dashboard
8. Calm Autopilot UX

## Functional requirements

### Artist Website Engine
- Render public artist homepage.
- Render latest releases from database.
- Render release pages by slug.
- Render smartlink pages by release.
- Render audio player.
- Support theme tokens.
- Support Echo Groove visual identity first.

### Release Cockpit
- Authenticated admin.
- Dashboard with next best action.
- Create/edit release.
- Upload audio and cover art.
- Autosave metadata.
- Generate draft.
- Preview release page.
- Publish/unpublish release.
- Show readiness score and checklist.
- Support Simple Mode and Power Mode.

### Promo Engine
- Generate promo assets from approved release metadata.
- Generate at least 9:16, 1:1, and Story outputs.
- Support preview before download.
- Support downloadable promo pack.
- Track render job status.
- Retry failed render jobs.

### Trend/Caption Assistant
- Generate platform-specific captions.
- Generate hashtags by platform.
- Support Safe/Balanced/Aggressive modes.
- Explain why recommendations were chosen.
- Filter risky, irrelevant, or blocked tags.
- Allow manual edit and save.

### Social Publishing/Fallback
- Store social account connection status.
- Verify account/provider readiness before publish.
- Support manual fallback for all platforms.
- Support copy caption + download asset + mark as posted.
- Store external social post URL manually when needed.
- Future provider adapters: Meta, TikTok, YouTube.

### Analytics
- Track website events.
- Track smartlink clicks.
- Track promo downloads.
- Track social status.
- Allow manual performance entry.
- Show release performance dashboard.
- Recommend reusable campaign styles.

## Out of scope for private v1
- Public SaaS signup.
- Billing.
- Team invites.
- Customer support console.
- Template marketplace.
- Public onboarding wizard for unknown artists.

## Release criteria
The product is private-v1 ready when Echo Groove can run a real release from upload to analytics without developer intervention.
