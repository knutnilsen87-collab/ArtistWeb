---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Incident Response

## Severity examples
- Sev 1: public site down during release.
- Sev 2: admin cannot publish release.
- Sev 2: worker cannot render promo assets.
- Sev 3: provider publishing unavailable but manual fallback works.
- Sev 3: analytics delayed.

## Response rules
- Preserve user work first.
- Offer manual fallback where possible.
- Do not retry provider publish blindly.
- Do not delete failed assets automatically.
- Log root cause and prevention task.

## Post-incident checklist
- what failed
- user impact
- workaround
- fix applied
- test added
- documentation updated
