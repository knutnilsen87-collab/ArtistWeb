# Frontend Artist Site Data Contract

## Purpose
Define what data the public artist site needs from admin/store.

## PublicVinylItem
```ts
type PublicVinylItem = {
  id: string;
  sourceType: 'audio_track' | 'release';
  sourceId: string;
  title: string;
  artistName: string;
  audioUrl: string;
  coverUrl?: string;
  releaseUrl?: string;
  smartlinkUrl?: string;
  ctaText: string;
  status: 'listen_now' | 'pre_save' | 'out_now' | 'locked';
  placement: 'latest_tracks' | 'latest_releases' | 'player_only' | 'white_label';
  position?: number;
};
```

## PublicRelease
```ts
type PublicRelease = {
  id: string;
  title: string;
  artistName: string;
  coverUrl?: string;
  audioUrl?: string;
  releaseDate?: string;
  genre?: string;
  mood?: string;
  story?: string;
  smartlinkUrl?: string;
};
```

## Rules
- Public site renders only visible/public placements.
- Draft/library-only items must not appear.
- Temporary titles must not appear.
- Missing cover must use safe default visual.

## DoD
- Frontend uses this contract or equivalent view model.
- Admin preview and public site render the same source data.
