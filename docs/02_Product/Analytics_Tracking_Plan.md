---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Analytics Tracking Plan

## Event naming rules
- Use snake_case.
- Include `artist_id`, `release_id`, and `campaign_id` when available.
- Include `source`, `platform`, and `template_id` when relevant.
- Do not send secrets, raw tokens, or private provider payloads.

## Public website events
- page_view
- hero_cta_click
- release_card_click
- release_page_view
- listen_now_click
- track_play
- track_pause
- track_progress_25
- track_progress_50
- track_progress_75
- smartlink_click
- newsletter_signup
- merch_click
- epk_download
- booking_contact_click

## Admin events
- admin_login
- release_create_started
- audio_upload_started
- audio_upload_completed
- cover_upload_completed
- release_draft_created
- release_metadata_saved
- release_preview_opened
- release_published
- release_unpublished
- promo_generation_started
- promo_generation_completed
- promo_generation_failed
- promo_asset_previewed
- promo_pack_downloaded
- caption_generated
- caption_approved
- hashtag_set_applied
- provider_probe_started
- provider_probe_failed
- provider_verify_started
- social_post_scheduled
- social_post_published
- social_post_failed
- manual_post_marked_done
- manual_social_metrics_added

## Analytics dashboards
- Release overview.
- Smartlink conversion.
- Promo asset usage.
- Platform comparison.
- Caption/template performance.
- Website listener funnel.
- Manual vs provider posting completion.

## Recommendation inputs
- best-performing template
- best-performing caption tone
- best-performing platform
- conversion from release page to smartlink click
- platform click distribution
- promo asset download/use history
