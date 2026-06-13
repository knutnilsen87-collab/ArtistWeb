---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Roles and Permissions Matrix

## Private v1 role model
Private v1 only requires one authenticated owner/admin role.

| Role | Description | Permissions |
|---|---|---|
| Owner | Echo Groove owner/admin | Full access to all private features |
| Public visitor | Anonymous website visitor | View public pages, play public tracks, click links |
| Worker | Background system actor | Render assets, process jobs, update job status |
| Provider callback | External platform callback | Update provider status/results only through verified endpoints |

## Future roles
Do not implement unless needed, but design data model so they can be added later.

| Future role | Use |
|---|---|
| Artist Admin | Manage one artist |
| Manager | Manage multiple artists |
| Editor | Prepare releases but cannot publish |
| Viewer | View analytics only |
| Support Admin | SaaS support after public launch |

## Permission rules
- Public visitors never access admin data.
- Provider tokens are server-only.
- Worker cannot perform public/social publish without an approved job created by admin.
- Destructive actions require owner/admin confirmation.
