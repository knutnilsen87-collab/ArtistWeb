# Frontend Vinyl Binding Spec

## Purpose
The public artist website should render vinyl/player cards from real backend/local data, not hardcoded static cards.

## Core rule
Frontend vinyl cards must come from visible WebsitePlacements and/or published Releases.

## Data source logic
Frontend should fetch or receive:

```txt
WebsitePlacements where visibility = public and section is visible
```

Possible source types:

```txt
audio_track
release
```

## Rendering model
Each placement becomes a card/player item.

```tsx
<VinylCard placement={placement} />
```

or

```tsx
<VinylCard release={release} audioTrack={audioTrack} />
```

## VinylCard data needs

```ts
type VinylCardViewModel = {
  id: string;
  title: string;
  artistName: string;
  audioUrl: string;
  coverUrl?: string;
  vinylLabelUrl?: string;
  ctaText: string;
  releaseUrl?: string;
  smartlinkUrl?: string;
  glowColor?: string;
  status: 'listen_now' | 'pre_save' | 'out_now' | 'locked';
};
```

## User interaction
When user clicks vinyl:

1. Global player loads audio.
2. Vinyl enters active/playing state.
3. Player shows title/artist.
4. Analytics event is recorded locally.

## Admin connection
When admin publishes AudioTrack to artist site:

```txt
AudioTrack → WebsitePlacement → Frontend VinylCard
```

When admin publishes Release:

```txt
Release → WebsitePlacement → Frontend VinylCard
```

## Placement options
Support at minimum:

```txt
Latest Tracks
Latest Releases
Player only
Hidden link
```

Future:

```txt
White Label / gated
Featured Release
Merch/audio bundle
```

## Avoid
- Hardcoded vinyl data.
- Publicly rendering draft/unconfirmed tracks.
- Rendering temporary generated titles.
- Breaking global player if cover/art missing.

## Done for this module
- Published AudioTrack appears on frontend.
- Published Release appears on frontend.
- Vinyl plays correct audio.
- Unpublished items disappear.
- Frontend uses data/state, not hardcoded cards.
