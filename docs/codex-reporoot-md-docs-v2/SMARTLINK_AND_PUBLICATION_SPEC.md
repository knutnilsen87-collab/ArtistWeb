# Smartlink and Publication Spec

## Purpose
Create a dedicated landing page for each public track/release that routes listeners to platforms and tracks clicks.

## Smartlink modes
- Pre-save.
- Out Now.
- Hidden/private preview.
- Manual fallback.

## Supported destinations
- Spotify.
- Apple Music.
- YouTube.
- Beatport.
- Bandcamp.
- SoundCloud.
- Artist site player.
- Custom link.

## Data model
```ts
type Smartlink = {
  id: string;
  artistId: string;
  sourceType: 'audio_track' | 'release';
  sourceId: string;
  slug: string;
  mode: 'pre_save' | 'out_now' | 'hidden';
  destinations: SmartlinkDestination[];
  status: 'draft' | 'public' | 'archived';
};
```

## UX
Admin should show:
- smartlink preview,
- missing destination warnings,
- copy URL button,
- click analytics.

## Frontend
Smartlink page should be mobile-first, fast, and brand-consistent.

## DoD
- Smartlink can be generated.
- Link can be copied.
- Clicks tracked locally.
- Destinations editable.
