---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Observability Minimum Contract

Every important mutation must log:
- request_id
- user_id where available
- artist_id
- release_id where available
- action
- result
- error_code if failed
- duration_ms

Every background job must log:
- job_id
- job_type
- status transition
- attempt_count
- error_code
- human_error_message
- duration_ms

Every provider action must log:
- platform
- action
- probe/verify/publish
- normalized result
- no raw tokens
