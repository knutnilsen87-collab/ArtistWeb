---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Worker State Machine Spec

## Job types
- audio_metadata_extract
- waveform_generate
- promo_render
- promo_pack_zip
- provider_probe
- provider_verify
- provider_publish
- analytics_sync

## Job states

```text
queued → processing → completed
queued → processing → failed
queued → cancelled
failed → queued (retry)
```

## Required job fields
- job_id
- job_type
- artist_id
- release_id
- status
- input
- output
- error_code
- human_error_message
- attempt_count
- max_attempts
- timestamps

## Render job flow
1. Create job row as queued.
2. Worker locks job.
3. Worker validates source assets.
4. Worker renders output.
5. Worker writes media asset.
6. Worker creates/updates promo asset.
7. Worker marks job completed.
8. On failure, worker records recoverable error and retry option.

## Failure rules
- Failed promo render must not fail release publish.
- Failed provider publish must not fail website release.
- Failed audio metadata should allow manual metadata entry.
- Jobs must be idempotent where practical.

## Human error messages
Every failed job must include a clear user-facing message, not only a stack trace.
