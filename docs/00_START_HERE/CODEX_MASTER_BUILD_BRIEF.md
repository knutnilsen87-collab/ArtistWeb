---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# CODEX MASTER BUILD BRIEF

## Mission
Build **Echo Groove Launch OS v1**, a private market-complete version of Artist Web World.

The product must let the owner run a real Echo Groove music release from upload to launch package to analytics, with the same feature surface and quality bar intended for the later market product.

## Non-negotiable product behavior
- One obvious next action on each screen.
- Upload creates a release draft.
- Release drafts can be previewed before public publishing.
- Public website publishing works even if promo/social jobs fail.
- Promo assets can always be downloaded manually.
- Social publishing requires explicit review and confirmation.
- External provider failure never destroys user work.
- Every generated output has a visible preview.
- Drafts autosave.
- Errors are human-readable and recoverable.
- Advanced settings are hidden by default.
- Power Mode exists for advanced controls.
- Analytics are captured from day one.

## Build philosophy
Build vertical release loops:

1. upload → draft → release page
2. release page → promo pack
3. promo pack → captions/hashtags
4. captions/assets → social prep/fallback
5. published campaign → analytics/recommendations

Do not build isolated systems that do not advance the main loop.

## First private release workflow

```text
Admin logs in
→ creates release
→ uploads audio and cover art
→ confirms metadata
→ system generates release draft
→ admin previews website release page
→ admin publishes to website
→ system generates promo videos/images
→ system generates platform captions/hashtags
→ admin reviews launch checklist
→ admin downloads or schedules/posts promo content
→ admin tracks performance
→ system recommends what to reuse next time
```

## Required modules
- Artist Website Engine
- Release Cockpit
- Audio Player
- Media Upload & Asset Library
- Promo Engine
- Trend/Caption Assistant
- Social Provider/Fallback Layer
- Smartlink Engine
- Analytics Dashboard
- Readiness/Launch Checklist
- Worker/Job System

## Deferred modules
- Public signup
- Billing
- Team invitations
- Customer support console
- Marketplace/templates for external creators
- Enterprise permissions
- Public multi-tenant onboarding

## Recommended stack
- Next.js App Router
- TypeScript
- Tailwind CSS
- PostgreSQL
- Prisma
- S3-compatible storage: Cloudflare R2, AWS S3, or Supabase Storage
- Redis/BullMQ or Inngest for background jobs
- Remotion + FFmpeg for promo rendering
- PostHog or internal event table for analytics
- Deployed web app on Vercel/Fly/Render
- Worker on Fly/Render/Railway or similar

## Codex coding standards
- Prefer explicit domain modules.
- Keep provider adapters isolated.
- Never expose raw tokens to frontend.
- Use typed server actions/API routes.
- Store all media and rendered assets as records.
- Jobs must be retryable.
- Every status should have loading/error/empty states.
- Every public slug must be stable.
- Add tests around release state transitions and job state transitions.
