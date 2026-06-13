---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Information Architecture

## Public routes
- `/` — Echo Groove homepage
- `/releases` — release index
- `/releases/[slug]` — public release page
- `/listen/[slug]` — smartlink page
- `/epk` — electronic press kit
- `/contact` — contact/booking

## Admin routes
- `/admin` — dashboard
- `/admin/releases` — releases list
- `/admin/releases/new` — create release
- `/admin/releases/[id]` — release overview
- `/admin/releases/[id]/details`
- `/admin/releases/[id]/media`
- `/admin/releases/[id]/preview`
- `/admin/releases/[id]/promo`
- `/admin/releases/[id]/captions`
- `/admin/releases/[id]/social`
- `/admin/releases/[id]/analytics`
- `/admin/assets`
- `/admin/settings`
- `/admin/settings/providers`
- `/admin/settings/brand`
- `/admin/settings/power-mode`

## Navigation rules
- Public nav must be simple.
- Admin nav must emphasize current release workflow.
- Release-specific tabs should persist across release pages.
- Dashboard must always offer next best action.
