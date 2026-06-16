# Analytics Event Schema

## Purpose
Define local and future production analytics events.

## Core events
```txt
audio_uploaded
audio_preview_played
audio_metadata_updated
audio_published_to_site
audio_unpublished_from_site
release_created
release_published
release_unpublished
vinyl_clicked
player_started
player_paused
release_page_viewed
smartlink_opened
smartlink_destination_clicked
promo_campaign_generated
promo_asset_previewed
promo_asset_downloaded
caption_copied
social_draft_created
social_draft_scheduled
social_draft_marked_posted
```

## Event shape
```ts
type AnalyticsEvent = {
  id: string;
  artistId: string;
  eventName: string;
  sourceType?: 'audio_track' | 'release' | 'placement' | 'promo_asset' | 'social_post';
  sourceId?: string;
  metadata?: Record<string, unknown>;
  createdAt: string;
};
```

## Dashboard metrics
- audio uploads,
- published tracks,
- vinyl clicks,
- player starts,
- smartlink clicks,
- promo downloads,
- caption copies,
- scheduled drafts.

## DoD
- Events recorded for core admin/frontend actions.
- Analytics dashboard uses events, not hardcoded numbers.
