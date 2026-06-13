---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# API Specification

## Style
Use typed server actions or REST endpoints. Keep all mutations authenticated.

## Public endpoints
- `GET /api/public/artists/:slug`
- `GET /api/public/releases/:slug`
- `POST /api/public/events`
- `POST /api/public/smartlink-click`

## Admin release endpoints
- `GET /api/admin/releases`
- `POST /api/admin/releases`
- `GET /api/admin/releases/:id`
- `PATCH /api/admin/releases/:id`
- `POST /api/admin/releases/:id/publish`
- `POST /api/admin/releases/:id/unpublish`
- `POST /api/admin/releases/:id/archive`

## Media endpoints
- `POST /api/admin/uploads/presign`
- `POST /api/admin/media/:id/confirm`
- `POST /api/admin/releases/:id/audio`
- `POST /api/admin/releases/:id/cover`

## Promo endpoints
- `POST /api/admin/releases/:id/promo/render`
- `GET /api/admin/releases/:id/promo-assets`
- `POST /api/admin/promo-assets/:id/approve`
- `POST /api/admin/releases/:id/promo-pack`

## Caption endpoints
- `POST /api/admin/releases/:id/captions/generate`
- `POST /api/admin/caption-sets/:id/approve`
- `PATCH /api/admin/caption-sets/:id`

## Social endpoints
- `GET /api/admin/providers`
- `POST /api/admin/providers/:platform/connect`
- `POST /api/admin/providers/:id/probe`
- `POST /api/admin/social-posts/:id/verify`
- `POST /api/admin/social-posts/:id/publish`
- `POST /api/admin/social-posts/:id/schedule`
- `POST /api/admin/social-posts/:id/manual-complete`

## Analytics endpoints
- `GET /api/admin/releases/:id/analytics`
- `POST /api/admin/social-posts/:id/manual-metrics`

## Error shape
```json
{
  "ok": false,
  "error_code": "provider_not_ready",
  "message": "TikTok publishing is not ready. You can still download the asset and publish manually.",
  "recoverable": true,
  "recommended_action": "manual_fallback"
}
```
