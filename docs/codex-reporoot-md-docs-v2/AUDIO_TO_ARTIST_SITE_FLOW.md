# Audio to Artist Site Flow

## Purpose
Allow an uploaded audio track to be published/displayed on the artist website without creating a full release campaign.

This is a lightweight path for tracks, demos, previews, white labels, or simple artist-page audio posts.

## Difference from Release

### Publish to artist site
Lightweight. Creates a WebsitePlacement.

```txt
AudioTrack → WebsitePlacement → Frontend vinyl/player card
```

### Create release
Formal campaign. Creates a Release and may trigger promo, smartlink, social drafts, schedule, etc.

```txt
AudioTrack → Release → PromoCampaign → SocialDrafts → WebsitePlacement
```

## Publish to artist site flow
From Audio Library:

```txt
Audio Library
→ select audio track
→ Publish to artist site
→ confirm display title
→ choose placement
→ choose visual/cover
→ preview vinyl/player card
→ publish
```

## Required placement options
At minimum:

```txt
Latest Tracks
Latest Releases / Vinyl Grid
Player only
Hidden link only
```

Future:

```txt
White Label / gated
Featured Track
Private preview
```

## WebsitePlacement data model

```ts
type WebsitePlacement = {
  id: string;
  artistId: string;
  sourceType: 'audio_track' | 'release';
  sourceId: string;
  section: 'latest_tracks' | 'latest_releases' | 'player_only' | 'hidden' | 'white_label';
  visibility: 'draft' | 'public' | 'private' | 'gated';
  displayTitle: string;
  ctaText: 'Listen Now' | 'Pre-save' | 'Out Now' | 'Unlock' | 'Play';
  position?: number;
  coverAssetId?: string;
  glowColor?: string;
  publishedAt?: string;
  createdAt: string;
  updatedAt: string;
};
```

## Required UI states
### Before publish
Show:

```txt
This track is in your Audio Library only.
It is not visible on the artist site yet.
```

Primary action:

```txt
Publish to artist site
```

Secondary action:

```txt
Create release
```

### Confirm display title
If the title is unconfirmed:

```txt
Set the public track title before publishing.
```

### Placement selection
User chooses where the audio should appear.

### Preview
Show a preview of the frontend card/vinyl/player item.

### Publish success
Show:

```txt
Track published to artist site.
```

Next actions:

```txt
Open artist site
Open preview
Create promo campaign
Unpublish
```

## Rules
- Do not publish without confirmed public title.
- Do not publish ugly generated/test-like titles.
- Do not require release date for lightweight site publishing unless placement requires it.
- Do not require promo generation for lightweight site publishing.
- The user must understand this is not a full release campaign.

## Done for this module
- User can publish an AudioTrack to artist site without creating Release.
- WebsitePlacement is created.
- Frontend can render it.
- Unpublish/removal is possible.
- Public title is confirmed before visibility.
