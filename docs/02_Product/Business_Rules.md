---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Business Rules

## Release rules
- A release cannot be published without title, artist, audio file, and cover art.
- A release can be saved as draft with missing fields.
- Publishing a release updates public website visibility.
- Website publish must not depend on successful promo rendering.
- Release slugs must be unique per artist.
- Archived releases remain accessible to admin but not necessarily highlighted publicly.

## Promo rules
- Promo assets must use approved release metadata.
- A promo pack must include clear filenames.
- Failed render jobs must be retryable.
- Download fallback must always exist.
- Generated assets must be previewed before external publishing.

## Caption/trend rules
- Recommendations must be platform-specific.
- Trend suggestions must not override brand safety.
- Blocked words/tags must be excluded.
- Captions must remain editable.
- If data source is manual/seeded, UI must not claim real-time virality.

## Social rules
- No auto-publish without explicit confirmation.
- Provider health probe does not equal publish readiness.
- Verify must run immediately before publish/schedule.
- Failed social publishing must not change release status to failed.
- Manual fallback should be offered on any provider failure.
- All publish attempts must be logged.

## Analytics rules
- Every public page should send page_view.
- Every smartlink button click should be tracked.
- Manual social metrics must be editable.
- Analytics should show helpful recommendations, not only raw numbers.

## Safety rules
- Tokens never go to frontend.
- Destructive actions require confirmation.
- Unpublish is available for public release pages.
- Delete source media requires explicit confirmation.
