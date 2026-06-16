# Media Storage and Processing Pipeline

## Purpose
Define how audio, cover-art, visual assets and generated promo files move through the system.

## Local MVP
Acceptable:
- local JSON/data store,
- local `/public/uploads`,
- local `/public/generated`.

## Production target
Use object storage:
- Cloudflare R2,
- AWS S3,
- Supabase Storage,
- or compatible storage.

## Upload pipeline
```txt
Browser upload
→ validation
→ storage
→ MediaAsset record
→ processing job
→ derived assets
→ UI update
```

## Audio processing
- validate MP3/WAV,
- extract metadata,
- duration,
- waveform,
- preview clip later,
- BPM/key later.

## Artwork processing
- validate image type,
- store original,
- create thumbnail,
- create square/social crops,
- optional dominant color extraction,
- optional vinyl label crop.

## Promo processing
- render video/image outputs,
- store generated assets,
- attach to release/campaign,
- expose download URLs.

## Cleanup/archive
- Archive should hide assets, not immediately delete source.
- Delete must require confirmation.
- Generated assets can be regenerated if originals exist.
