# Data Migration and Cleanup Spec

## Purpose
Remove or isolate test data before demo/production.

## Known issue
Test/generated names like `Ux Flow Audio 1781467878838` may exist. These must not appear as polished public titles.

## Cleanup categories
- Test audio uploads.
- Generated placeholder releases.
- Old local generated promo assets.
- Duplicate tracks.
- Bad titles.
- Unused media assets.

## Rules
- Archive before destructive delete.
- Keep demo data if intentionally marked demo.
- Require title confirmation for anything public.

## Migration steps
1. Identify all AudioTracks/Releases with generated/test-like titles.
2. Mark as `metadata_needed` or `archived`.
3. Preserve source files unless user confirms deletion.
4. Create clean Echo Groove seed/demo release.
5. Verify frontend only shows approved public items.
