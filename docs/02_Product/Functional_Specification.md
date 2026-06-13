---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Functional Specification

## 1. Authentication
- Admin must log in before accessing cockpit.
- First version can support one owner account.
- Auth session must protect all admin APIs.
- Public pages must not require auth.

## 2. Dashboard
The dashboard shows:
- current active release/campaign
- next best action
- readiness score
- recent releases
- failed jobs needing retry
- analytics snapshot
- quick create release button

Primary CTA examples:
- Create Release
- Continue Draft
- Generate Promo Pack
- Review Captions
- Publish Release
- Download Promo Pack

## 3. Release creation flow
1. Start new release.
2. Upload audio file.
3. Upload cover art.
4. Enter title, subtitle, release date, genre, mood, description, links.
5. System creates draft.
6. System extracts or accepts duration/waveform metadata.
7. Admin reviews generated release page.
8. Admin publishes to website.

## 4. Release states
- draft
- processing
- ready
- scheduled
- published
- archived
- failed

## 5. Promo flow
1. Select release.
2. Select template or use recommended template.
3. Generate preview.
4. Render assets.
5. Review outputs.
6. Download promo pack.
7. Mark assets approved.

## 6. Caption/trend flow
1. Select platform.
2. Choose mode: Safe, Balanced, Aggressive.
3. Generate captions and hashtags.
4. Review explanation.
5. Edit if needed.
6. Save selected version.

## 7. Social workflow
The private build must support both provider-based and manual workflows.

Manual fallback:
- copy caption
- download correct asset
- open platform manually
- mark as posted
- paste resulting URL
- add manual performance later

Provider workflow:
- connect account
- probe account health
- verify post requirements
- schedule/publish
- store provider post ID
- store result status

## 8. Analytics workflow
- Capture public site events.
- Capture smartlink clicks.
- Capture admin actions.
- Show release-level metrics.
- Allow manual social metrics input.
- Recommend which templates/captions to reuse.

## 9. Error handling
Every blocking error must show:
- what happened
- why it likely happened
- what can be retried
- whether manual fallback exists
- whether release publishing is still safe
