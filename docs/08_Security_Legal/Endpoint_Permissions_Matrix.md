---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Endpoint Permissions Matrix

| Endpoint group | Public visitor | Owner/admin | Worker | Provider callback |
|---|---:|---:|---:|---:|
| Public artist pages | read | read | no | no |
| Public release pages | read published | read | no | no |
| Admin releases | no | full | limited internal | no |
| Media upload | no | full | process | no |
| Promo render | no | start/read | process | no |
| Captions | no | full | no | no |
| Social publish | no | approve/start | execute approved job | callback update |
| Analytics events | create limited | read | process | no |
| Provider tokens | no | no raw access | secure server only | no raw access |

## Rule
Frontend never receives raw provider tokens or unrestricted storage credentials.
