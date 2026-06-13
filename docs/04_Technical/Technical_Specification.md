---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Technical Specification

## Core entities
- Artist
- Release
- Track
- MediaAsset
- PromoTemplate
- PromoAsset
- RenderJob
- Campaign
- SocialAccount
- SocialPost
- CaptionSet
- TrendRecommendation
- Smartlink
- AnalyticsEvent
- ProviderConnection

## State machines

### Release
draft → processing → ready → scheduled → published → archived
failed can occur from processing, but website publish failures should be recoverable.

### Render job
queued → processing → completed | failed | cancelled

### Social post
draft → ready → verifying → scheduled | published | manual_required | failed

## File handling
- Audio uploads stored as source media.
- Cover art stored as source media.
- Rendered promo outputs stored as promo assets.
- Promo pack is generated as ZIP from approved promo assets.
- Store metadata: mime type, size, duration, dimensions, checksum where practical.

## Audio processing
- Validate file type.
- Store duration.
- Generate waveform data where practical.
- Create preview-safe playback URL for admin.
- Public playback only for published releases.

## Promo rendering
- Input: release metadata, cover art, audio/waveform, template, format.
- Output: rendered file, preview thumbnail, asset metadata.
- Must support retry.
- Must store render logs/error details.

## Smartlinks
- Smartlink page lists platform links.
- Track outbound clicks.
- Allow manual platform links until provider integrations exist.

## Security
- Admin auth required.
- Server-only tokens.
- Environment variables for secrets.
- Input validation on every mutation.
- Public pages expose only published content.
