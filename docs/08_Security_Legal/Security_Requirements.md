---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Security Requirements

## Auth
- Admin routes require authentication.
- Public routes expose only published content.
- Owner role has full private v1 access.

## Secrets
- Provider tokens never exposed to frontend.
- Store tokens encrypted or through secure secret reference.
- Do not log raw tokens, auth headers, signed URLs, or provider secrets.

## Upload security
- Validate file type and size.
- Use signed upload URLs.
- Restrict public access to unpublished media.
- Scan or validate media where practical.
- Do not trust client-provided metadata.

## Social publishing safety
- Explicit confirmation required.
- Verify before publish.
- Log every publish attempt.
- Manual fallback always available.

## Data protection
- Avoid unnecessary personal data.
- Hash IPs if stored for analytics.
- Provide deletion/export path before public SaaS launch.
