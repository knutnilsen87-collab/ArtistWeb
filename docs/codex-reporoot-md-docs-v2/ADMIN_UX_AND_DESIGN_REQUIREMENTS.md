# Admin UX and Design Requirements

## UX principle
The admin must feel like a premium Launch OS, not a technical file manager.

## Audio Library UX
Audio Library should feel like a clean professional music vault.

Required sections:

```txt
Upload Audio
All Audio
Recently Uploaded
Used in Releases
Published to Site
Archived
```

Each audio item should show:

- title / filename,
- status,
- version,
- play action,
- metadata action,
- publish action,
- create release action.

## Status language
Use human language:

```txt
Library only
Ready to publish
Published to artist site
Used in release
Metadata needed
```

Avoid technical-only language.

## Guided flow
When user uploads audio, show next actions:

```txt
Audio uploaded.
This track is now in your Audio Library.
What do you want to do next?

[Publish to artist site]
[Create release]
[Edit metadata]
```

## Title hygiene
Never let generated/test-like titles become public without confirmation.

## Visual style
Preserve:

- Purposeful Minimalism,
- Dark Liquid Glass,
- velvet purple base,
- subtle violet glow,
- clear spacing,
- one primary action per view,
- no horizontal overflow.

## Audio Library card layout example

```txt
[play icon] Your Guitar Knows My Name.wav    Status: Library only
           Suggested title: Your Guitar Knows My Name
           Version: Master    Duration: 04:28

[Play] [Edit metadata] [Publish to artist site] [Create release]
```

## Empty state
When no audio exists:

```txt
Your Audio Library is empty.
Upload your first track to start building your artist world.

[Upload audio]
```

## Success state
After upload:

```txt
Audio uploaded.
Your track is now safely stored in the Audio Library.

Next step:
Publish it to the artist site or create a full release campaign.
```

## Done
- User understands audio is uploaded but not public.
- User sees clear choices after upload.
- UI does not force release creation.
- Actions are obvious and premium.
