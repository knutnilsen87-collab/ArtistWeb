# Important Functional Addendum - P0 Scope

The design handoff defines the visual system, but this implementation must build a functional Release Cockpit MVP where the full local/manual-fallback release-to-promo workflow works end-to-end.

## Scope Rules

- Work in `C:\aww-run`.
- Do not use the old F: repo except as archive/reference.
- Do not implement real social API publishing yet.
- Do not connect real Instagram, TikTok, Facebook, or YouTube providers yet.
- Do not claim full product completion.
- Do not make destructive changes to uploads, app data, auth, provider logic, or dependency versions unless strictly necessary and explained.
- Manual social fallback must be first-class.
- No accidental public/social publish.
- Build design and functionality together as vertical slices.

## P0 Requirements Implemented In This Pass

- Drag-and-drop audio upload with MP3/WAV validation, local storage, status UI, and readiness update.
- Cover upload with PNG/JPG/WEBP validation, local storage, preview, status UI, and readiness update.
- Release draft creation, default Echo Groove rules, slug generation, and filename-based audio title extraction for generic drafts.
- Readiness score based on audio, cover, title, release date, website preview, promo assets, captions, and social drafts.
- Generate Promo Campaign action that creates local promo assets, captions, and social drafts.
- Deterministic local promo assets for Instagram Reel, TikTok, YouTube Shorts, Facebook Reel, Story, Square Feed, and Thumbnail.
- Local curated trend and hashtag scoring for Safe, Balanced, and Aggressive modes.
- Platform-specific captions with hashtags and selected/rejected tag explanations.
- Social post drafts for Instagram, TikTok, Facebook, and YouTube Shorts with manual fallback statuses.
- Internal schedule plan with recommended posting times and no real publishing.
- Local analytics dashboard for release created, upload, promo, copy, download, schedule, and manual social events.
- Release Cockpit sections: Overview, Audio, Artwork, Website, Promo, Schedule, Analytics, and Media Library.
- Promo Studio and Media Library surfaces with visible, copyable, or downloadable outputs.

## Verification Requirement

Before claiming this P0 pass complete, run:

- `npm ls next`
- `npm ls react react-dom`
- `npm ls typescript`
- `npm run typecheck`
- `npm run lint`
- `npm test`
- `npm run build`
- dev smoke for `/`
- dev smoke for `/admin`
- browser/manual smoke of the release flow where practical
