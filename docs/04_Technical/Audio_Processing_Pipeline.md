---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Audio Processing Pipeline

## Inputs
- MP3
- WAV
- M4A if supported
- FLAC optional later

## Pipeline
1. User uploads audio via signed URL.
2. Server confirms upload and creates media asset.
3. Worker validates file.
4. Worker extracts duration and basic metadata.
5. Worker generates waveform JSON or image.
6. Track record is updated.
7. Admin preview becomes available.

## Required outputs
- duration_seconds
- playable admin preview URL
- waveform data where possible
- error state if processing fails

## Rules
- Audio processing failure should not delete source upload.
- User can retry processing.
- User can enter missing metadata manually.
- Public playback only for published release.
- Never expose private storage keys directly to public clients.
