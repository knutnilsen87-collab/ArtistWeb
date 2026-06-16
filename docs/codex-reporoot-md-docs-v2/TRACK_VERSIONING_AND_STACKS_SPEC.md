# Track Versioning and Stacks Spec

## Purpose
Support multiple versions of the same track.

## Version types
- Master.
- Radio Edit.
- Extended Mix.
- Club Mix.
- Instrumental.
- Acapella.
- Demo.
- Master v1/v2.

## TrackStack model
```ts
type TrackStack = {
  id: string;
  artistId: string;
  title: string;
  versions: AudioTrack[];
  publicVersionId?: string;
  promoVersionId?: string;
  djVersionId?: string;
};
```

## UX
Audio Library should allow grouping audio files into a Track Stack.

Actions:
- Add version.
- Select public version.
- Select promo version.
- Rename version.
- Archive version.

## DoD
- Multiple files can belong to one musical track.
- User can choose which version appears on frontend.
- Promo can use a different version if desired.
