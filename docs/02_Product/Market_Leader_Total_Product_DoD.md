---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Market Leader / Total Product Definition of Done

## Purpose
This document defines what “complete” means for the private market-complete version. The product is not done when screens exist. It is done when the entire release flow feels effortless, safe, premium, and time-saving.

## Product North Star

| Field | Definition |
|---|---|
| Product name | Artist Web World / Echo Groove Launch OS |
| Category | Artist release cockpit / music launch operating system |
| Primary user | Echo Groove owner/admin in private v1 |
| Later primary user | Independent artists, producers, DJs, managers, small labels |
| Core job to be done | Turn a new song into a complete release page, smartlink, promo pack, captions, social workflow, and analytics |
| Market leadership claim | The product combines premium artist website, release workflow, promo generation, and launch tracking in one calm autopilot experience |
| Long-term product promise | Every release can be launched professionally in minutes instead of scattered across tools |
| Main alternative today | Manual use of website builders, smartlink tools, Canva/video editors, social apps, spreadsheets, and analytics dashboards |
| Reason users switch | Faster release prep, better output, less chaos |
| Reason users stay | Reusable campaign styles, premium branded assets, analytics learning, and lower launch stress |

## Desired product feel
Calm, premium, fast, intelligent, visual, safe, empowering, and artist-native.

## Product-level DoD
The product is done when:
- The full release journey works end-to-end.
- The admin always knows what to do next.
- The public site feels like an artist world, not a generic template.
- The release cockpit feels like a premium control room, not a cluttered SaaS backend.
- A complete release campaign can be created in minutes.
- Promo assets are beautiful enough to use publicly.
- Social provider failure does not block launch progress.
- Manual fallback is always available.
- Analytics produce useful recommendations, not just numbers.

## 1. Functional DoD
- Upload works for audio and cover art.
- Release draft creation works.
- Release metadata autosaves.
- Website release publishing works.
- Smartlink page generation works.
- Audio player works on public pages.
- Promo generation works for 9:16, 1:1 and Story.
- Promo pack download works.
- Captions and hashtags work per platform.
- Trend mode selection works.
- Social schedule/publish/fallback flows work.
- Analytics dashboard shows meaningful campaign data.
- Manual social performance entry exists.
- Previous campaign style can be reused.

## 2. UX DoD
- User always knows the next step.
- No screen feels cluttered.
- Every screen has one dominant primary action.
- Technical settings are hidden unless needed.
- Simple Mode is default.
- Power Mode exists for advanced settings.
- Every important output has preview.
- Every failure has recovery path.
- Long-running work has visible progress.
- Draft state is always clear.
- Readiness score explains what is missing.

## 3. Time-saving DoD
- Standard single release campaign can be created in minutes.
- Upload-to-release-draft requires minimal manual input.
- Upload-to-promo-pack works without external tools.
- Captions/hashtags are generated automatically.
- Formats are generated automatically.
- Successful prior styles can be reused.
- Manual copy/download/publish flow is organized from one screen.

## 4. Premium DoD
- Visual hierarchy is calm and intentional.
- Motion is smooth and fast.
- Neon and glass effects are controlled, not noisy.
- Admin uses 80% calm and 20% energy.
- UI copy feels human and confident.
- Public site feels immersive.
- Promo assets feel usable, not placeholder.

## 5. Safety DoD
- No accidental website publish.
- No accidental social publish.
- Full auto-publish requires explicit configuration and confirmation.
- Failed social publishing does not break release publishing.
- Tokens are encrypted/server-only.
- Risky or irrelevant hashtags are filtered.
- User can unpublish/rollback where appropriate.
- Deleting media requires confirmation.
- Every external publish attempt is logged.

## 6. Delight DoD
Required delight moments:
- Dropzone reacts beautifully.
- Metadata appears automatically where possible.
- Checklist fills itself as jobs complete.
- Promo videos appear with satisfying ready states.
- Launch progress shows visible wins.
- Analytics says what to do next.

## 7. No-question usability test
Give a new user a track and cover-art and ask them to launch it.

Pass criteria:
- They can find where to upload.
- They understand what was generated.
- They know what is missing.
- They can preview the release page.
- They can preview promo assets.
- They can download or schedule/post.
- They do not need external explanation.

## 8. Required UX checklist
```text
[ ] One primary action per screen.
[ ] Clear next action on dashboard.
[ ] Guided release flow exists.
[ ] Drag-and-drop and file picker both exist.
[ ] Autosave exists.
[ ] Preview exists before publish.
[ ] Release readiness score exists.
[ ] Fix-it-for-me actions exist for common issues.
[ ] All errors are human-readable.
[ ] Promo pack can be downloaded even without social APIs.
[ ] Trend recommendations explain why.
[ ] Simple Mode is default.
[ ] Power Mode is available but hidden.
[ ] Mobile admin supports review/approval flows.
[ ] User testing confirms no-question completion.
```

## 9. Private-to-market readiness checklist
Before opening to other users:
- Add public signup.
- Add billing.
- Add tenant isolation review.
- Add user roles.
- Add onboarding flow.
- Add support/admin tools.
- Add abuse prevention.
- Add terms/privacy final copy.
- Run security review.
- Test second artist with no code changes.
