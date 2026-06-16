# Production Hardening Plan

## Purpose
Move from local MVP to production-ready platform.

## 1. Auth hardening
- No public admin access.
- Secure sessions.
- Role-based permissions.
- Owner-only critical settings.

## 2. Media storage hardening
- Move from local `/public/uploads` to object storage.
- Preserve local dev fallback.
- Signed URLs for uploads.
- File type/size validation.
- Optional virus scanning later.

## 3. Database hardening
- Replace local JSON/data file with production DB where needed.
- Use migrations.
- Add indexes for artistId, status, createdAt, placement section.
- Backup policy.

## 4. Worker hardening
- Audio analysis worker.
- Promo render worker.
- Social publish worker.
- Analytics collector.
- Retry/failure state machine.

## 5. Error handling
- Human-readable errors.
- Recovery actions.
- Audit logs for publish/unpublish/social/account actions.

## 6. Security
- Encrypt provider tokens.
- Never expose provider tokens to frontend.
- Validate ownership for every admin API call.
- Avoid accidental publish.

## 7. Observability
- API logs.
- Worker job logs.
- Upload/render/social failure monitoring.
- Dashboard for job health.

## 8. Deployment
- Staging and production envs.
- Env var documentation.
- Storage bucket setup.
- DB migration steps.
- Rollback plan.

## 9. Production acceptance
Production is not ready until full end-to-end flow passes with auth, storage, rendering, frontend, and fallback verified.
