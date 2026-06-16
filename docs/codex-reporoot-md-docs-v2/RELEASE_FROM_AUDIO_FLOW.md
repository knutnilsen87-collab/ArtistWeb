# Create Release From Audio Flow

## Purpose
Allow a user to start a formal release campaign from an existing AudioTrack in the Audio Library.

## Entry point
From an Audio Library item:

```txt
[Create release]
```

## Flow

```txt
Audio Library
→ select audio
→ Create release
→ confirm final title
→ attach cover-art
→ set release date
→ set genre/mood
→ generate promo campaign
→ create social drafts
→ schedule
→ review & launch
```

## Release vs AudioTrack
A Release can use one or more AudioTracks. The AudioTrack remains in the Audio Library even after a release is created.

## Required release fields
- final release title,
- artist name,
- selected AudioTrack/version,
- release date,
- cover-art,
- genre,
- mood.

## Recommended fields
- short story/description,
- hook/lyric line,
- streaming links,
- artist logo,
- press/artist image,
- vertical visual/canvas.

## Version selection
If AudioTrack has versions, user must select:

```txt
Public player version
Promo/teaser version
DJ/download version later
```

## Title confirmation
If the source audio title is temporary/generated, require title confirmation before release creation completes.

Copy:

```txt
This looks like a temporary title. Set the final public release title before creating promo material.
```

## Release readiness
Release readiness should be calculated separately from AudioTrack readiness.

Release checklist:

```txt
Audio selected
Cover-art uploaded
Title confirmed
Release date set
Website preview ready
Promo assets generated
Captions generated
Social drafts ready
```

## Done for this module
- User can create a Release from selected AudioTrack.
- AudioTrack remains in Audio Library.
- Release stores reference to selected AudioTrack.
- Release readiness works.
- Promo flow can start from Release.
- Public title is confirmed before publishing.
