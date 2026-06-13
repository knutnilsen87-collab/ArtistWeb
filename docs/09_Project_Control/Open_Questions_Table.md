---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Open Questions Table

| Question | Default decision until answered | Impact |
|---|---|---|
| Which auth provider? | Use simplest secure option available | Low/medium |
| Which storage provider? | Use S3-compatible storage | Medium |
| Which worker queue? | Use BullMQ/Redis or Inngest | Medium |
| Should newsletter be real in v1? | Track signup intent or integrate later | Low |
| Which social platform first for real API? | Manual provider first, Meta likely first real adapter | Medium |
| Will promo rendering run on Vercel? | No, use separate worker/container | High |
| Which analytics provider? | Internal event table first | Low |
| How many promo templates for v1? | 3 polished templates | Medium |
| Should WebGL be included initially? | Not required; use performant CSS/canvas/video first | Medium |
