---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Provider Probe vs Verify Rule

## Probe
A lightweight check confirming that a provider/account appears connected and responsive.

Examples:
- Token can refresh.
- Account/page/channel info can be fetched.
- Basic required permissions appear present.

## Verify
A stronger check immediately before publish/schedule.

Examples:
- Media format is valid for platform.
- Caption length is valid.
- Account can publish this media type.
- Scheduled time is allowed.
- Required permissions are still valid.
- Provider-specific constraints are satisfied.

## Rule
- Run probe daily or on provider dashboard load.
- Run verify immediately before publish/schedule.
- Do not show account as fully ready unless verify passes for the intended action.
- If verify fails, offer manual fallback.
- Never equate connected account with publish-ready account.

## UI labels
- Connected
- Needs verification
- Ready to publish
- Manual fallback recommended
- Provider unavailable
