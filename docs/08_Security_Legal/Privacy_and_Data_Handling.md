---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Privacy and Data Handling

## Private v1
Data belongs to Echo Groove / owner. Still treat the app as if future users will trust it.

## Data categories
- Artist profile data.
- Release metadata.
- Uploaded audio/cover media.
- Generated promo assets.
- Social provider connection metadata.
- Analytics events.
- Manual social metrics.

## Rules
- Store minimal user data.
- Do not store unnecessary raw IPs.
- Never store raw provider tokens in plaintext.
- Never expose unpublished release media publicly.
- Allow manual deletion/archive for media and releases.
- Keep analytics event payloads free of secrets.

## Future SaaS requirements
Before public launch:
- Privacy policy.
- Terms.
- Data deletion procedure.
- Data export procedure.
- Cookie/analytics consent where required.
