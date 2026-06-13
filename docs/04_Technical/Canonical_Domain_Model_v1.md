---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Canonical Domain Model v1

## Artist
Represents a public artist brand.

Fields:
- id
- name
- slug
- display_name
- theme_id
- bio
- public_status
- created_at
- updated_at

## Release
Represents one music release campaign.

Fields:
- id
- artist_id
- title
- slug
- subtitle
- description
- release_type
- status
- release_date
- cover_asset_id
- primary_track_id
- smartlink_id
- readiness_score
- created_at
- updated_at
- published_at

## Track
Represents one audio track.

Fields:
- id
- artist_id
- release_id
- title
- audio_asset_id
- duration_seconds
- explicit
- track_number
- is_primary

## MediaAsset
Represents uploaded or generated media.

Fields:
- id
- artist_id
- release_id
- type
- storage_key
- public_url
- mime_type
- file_size
- width
- height
- duration_seconds
- checksum
- source
- status

## PromoAsset
Represents platform-ready generated asset.

Fields:
- id
- artist_id
- release_id
- template_id
- format
- media_asset_id
- status
- preview_url
- approved_at

## Campaign
Represents release launch campaign.

Fields:
- id
- artist_id
- release_id
- status
- launch_date
- campaign_mode
- notes

## SocialPost
Represents one platform-specific posting plan/result.

Fields:
- id
- artist_id
- campaign_id
- release_id
- platform
- status
- caption_set_id
- promo_asset_id
- scheduled_for
- published_at
- provider_post_id
- external_url
- fallback_required
- error_code
- human_error_message

## AnalyticsEvent
Generic analytics event.

Fields:
- id
- artist_id
- release_id
- campaign_id
- event_name
- source
- platform
- properties
- occurred_at
