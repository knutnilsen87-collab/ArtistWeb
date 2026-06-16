# Audio Library and Upload Model

## Core requirement
Uploading audio creates a library item only. It must not automatically create a formal Release.

## Product principle
Audio is a reusable source asset. A release is one possible use of that audio.

## Concepts to separate

### AudioAsset
The actual uploaded file.

Fields should include:

```ts
type AudioAsset = {
  id: string;
  artistId: string;
  filename: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
  durationSeconds?: number;
  uploadedAt: string;
};
```

### AudioTrack
A user-facing audio item in the artist's library.

```ts
type AudioTrack = {
  id: string;
  artistId: string;
  audioAssetId: string;
  suggestedTitle: string;
  publicTitle?: string;
  titleConfirmed: boolean;
  versionType?: 'master' | 'radio_edit' | 'extended_mix' | 'club_mix' | 'instrumental' | 'demo' | 'other';
  bpm?: number;
  musicalKey?: string;
  genre?: string;
  mood?: string;
  notes?: string;
  status: 'library_only' | 'metadata_needed' | 'ready' | 'published_to_site' | 'used_in_release' | 'white_label' | 'archived';
  createdAt: string;
  updatedAt: string;
};
```

### Release
A formal release/campaign object. This must be created explicitly by user action.

### WebsitePlacement
A public/private placement of a track or release on the artist website.

## Audio upload behavior
When a user uploads audio from the Audio section:

1. Validate file type.
2. Store uploaded file.
3. Create AudioAsset.
4. Create AudioTrack.
5. Add it to Audio Library.
6. Show upload success state.
7. Do NOT create Release automatically.
8. Do NOT publish automatically.

## Supported audio types for MVP
- `.mp3`
- `.wav`

## Audio Library UI
Every uploaded audio item should appear in a list/card with:

- play/preview button,
- filename,
- suggested title,
- final public title if confirmed,
- status,
- version type,
- duration/format/size where available,
- whether it is published to artist site,
- whether it is used in a release,
- action buttons.

## Required audio card actions
Each audio item should offer:

```txt
Play / Preview
Edit metadata
Publish to artist site
Create release
Add to existing release
Archive
```

Optional later:

```txt
Make White Label
Generate teaser
Replace file
Download original
```

## Generated/test-like titles
If an audio title looks generated or temporary, such as:

```txt
Ux Flow Audio 1781467878838
codex-test-audio
Untitled Release 12345
```

then do not treat it as a final public title.

Show:

```txt
This title looks temporary. Set the final public track title before publishing.
```

The user must confirm or edit the public title before website publishing or formal release publishing.

## Audio Library statuses
Use audio-specific statuses, not only release statuses:

```txt
Library only
Metadata needed
Ready
Published to site
Used in release
White Label
Archived
```

## Done for this module
- Audio upload creates a library item.
- The uploaded item appears in Audio Library.
- No Release is automatically created.
- Audio can be previewed.
- Metadata can be displayed/edited or at minimum prepared.
- Actions exist for Publish to artist site and Create release.
- Temporary/generated titles are gated before public display.
