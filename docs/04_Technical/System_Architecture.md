---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# System Architecture

## Architecture summary
A Next.js web application with server-side domain modules, PostgreSQL database, object storage for media, and a background worker for rendering and provider jobs.

## Main components

```text
Public Website
Admin Cockpit
Server API / Server Actions
Domain Modules
PostgreSQL
Object Storage
Worker Queue
Renderer
Provider Adapters
Analytics
```

## Recommended deployment
- Web app: Vercel, Fly, Render, or equivalent.
- Database: managed PostgreSQL.
- Storage: Cloudflare R2, S3, or Supabase Storage.
- Worker: separate process/container.
- Queue: Redis/BullMQ or Inngest.
- Renderer: Remotion + FFmpeg in worker environment.

## Domain modules
- artist
- releases
- media
- audio
- promo
- captions
- social
- analytics
- providers
- jobs
- settings

## Critical boundaries
- Frontend never handles raw provider tokens.
- Background jobs update state through server/domain layer.
- Provider adapters are isolated behind normalized contracts.
- Public routes only expose published/safe data.
- Admin routes require auth.
- Media objects store metadata and storage keys, not raw files in DB.

## Private v1 architecture principle
Build as single active tenant with multi-artist-ready data model.
