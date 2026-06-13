---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Technical Architecture Spec

## Stack
- Language: TypeScript
- Framework: Next.js App Router
- Styling: Tailwind CSS + CSS variables
- Database: PostgreSQL
- ORM: Prisma
- Storage: S3-compatible object storage
- Queue: BullMQ + Redis or Inngest
- Rendering: Remotion + FFmpeg
- Auth: Clerk, Supabase Auth, or NextAuth
- Analytics: internal event table first; optional PostHog integration later

## Suggested repo structure

```text
/apps
  /web
    /app
      /(public)
      /admin
      /api
    /components
    /lib
    /styles
  /worker
    /src

/packages
  /domain
    /artist
    /release
    /media
    /promo
    /caption
    /social
    /analytics
  /ui
  /config
  /types
  /providers
  /rendering
  /testing
```

## Server-side rules
- Use typed domain functions for mutations.
- Keep business rules outside UI components.
- Validate all inputs with Zod or equivalent.
- Store job status in DB.
- Use signed URLs for private media upload/download.
- Use stable slugs for public pages.
- Use idempotency keys for publish/render actions where practical.

## Frontend rules
- UI components should be reusable and theme-token driven.
- Admin screens must use Simple Mode by default.
- Avoid leaking implementation details in UI.
- Use optimistic UI only where rollback is simple.
- Show job status from database, not only local state.

## Worker rules
- Workers process render, audio, provider and analytics sync jobs.
- Jobs must be retryable.
- Failed jobs must store error_code and human_error_message.
- Worker should not have direct UI assumptions.
- Worker must not publish social content unless a verified, approved job exists.

## External providers
- Provider adapters must return normalized responses.
- Provider failures must not break release publish.
- If provider unavailable, manual fallback remains valid.

## Testing approach
- Unit tests for domain rules.
- Integration tests for release state transitions.
- Worker tests for job success/failure.
- E2E tests for upload-to-promo-pack flow.
