# CODEX START HERE — Artist Web World / Audio Library + Website Placement

## Purpose
This document is the first file Codex should read when working on the next implementation pass for Artist Web World.

The next product priority is to correct the product model so audio uploads are independent from releases.

## Canonical working tree
Work only in:

```txt
C:\aww-run
```

Do not use the old `F:` repo except as archive/reference.

## Required operational rule
Before changing code, always read:

```txt
C:\aww-run\status\status_bundle.txt
```

Update it before stopping.

## Current product correction
Audio upload must NOT automatically force release creation.

Correct model:

```txt
Upload audio
→ Audio Library item
→ user chooses what to do next
```

From the Audio Library, the user may choose:

```txt
Publish to artist site
Create release
Add to existing release
Use as promo teaser
Make White Label / gated later
Archive
```

## Hard rules
- Do not implement real social publishing in this pass.
- Do not connect real provider accounts in this pass.
- Manual social fallback remains first-class.
- No accidental public/social publish.
- Do not claim full product completion.
- Do not expose ugly generated/test IDs as final public titles.
- Do not change dependency versions unless strictly necessary and documented.
- Preserve existing P0 cockpit functionality unless replacing it with the corrected model.

## Main implementation target
Build the following vertical slice:

```txt
Audio upload
→ Audio Library
→ track preview + metadata
→ publish to artist site
→ frontend vinyl/player placement
→ optional create release from selected audio
```

## User-facing goal
A user must be able to upload audio without creating a release. The uploaded audio should appear in a clean Audio Library. From there, the user can choose whether to publish it to the artist site or create a formal release campaign.

## Related documents in this package
Read these in order:

1. `AUDIO_LIBRARY_AND_UPLOAD_MODEL.md`
2. `AUDIO_TO_ARTIST_SITE_FLOW.md`
3. `RELEASE_FROM_AUDIO_FLOW.md`
4. `FRONTEND_VINYL_BINDING.md`
5. `ADMIN_UX_AND_DESIGN_REQUIREMENTS.md`
6. `VERIFICATION_AND_DOD.md`
7. `STATUS_BUNDLE_UPDATE_TEMPLATE.md`


## Additional final-product docs
After the current Audio Library / Website Placement work, Codex should also use:

- `FINAL_PRODUCT_MASTER_PLAN.md`
- `PRODUCT_BACKLOG_NEXT_20_PRS.md`
- `PRODUCTION_HARDENING_PLAN.md`
- `AUTH_ROLES_AND_PERMISSIONS_SPEC.md`
- `MEDIA_STORAGE_AND_PROCESSING_PIPELINE.md`
- `PROMO_RENDERING_ENGINE_PRODUCTION_SPEC.md`
- `SMARTLINK_AND_PUBLICATION_SPEC.md`
- `SOCIAL_PROVIDER_CONNECTION_SPEC.md`
- `ANALYTICS_EVENT_SCHEMA.md`
- `FRONTEND_ARTIST_SITE_DATA_CONTRACT.md`
- `ERROR_HANDLING_AND_RECOVERY_SPEC.md`
- `HUMAN_REVIEW_CHECKLIST.md`
- `DESIGN_POLISH_AND_UI_QUALITY_BAR.md`
- `DEPLOYMENT_AND_ENVIRONMENT_SPEC.md`
- `DATA_MIGRATION_AND_CLEANUP_SPEC.md`
- `TRACK_VERSIONING_AND_STACKS_SPEC.md`
- `WHITE_LABEL_AND_GATED_CONTENT_SPEC.md`
- `LAUNCH_ASSISTANT_SCRIPTING_SPEC.md`
- `PUBLIC_RELEASE_PAGE_SPEC.md`
- `QA_AUTOMATION_PLAYBOOK.md`
