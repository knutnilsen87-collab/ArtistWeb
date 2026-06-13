---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Backend API Module Notes

## Required
- typed admin mutations
- public read endpoints
- analytics event ingestion
- signed upload URLs
- job status endpoints
- provider action endpoints

## Rules
- auth on admin endpoints
- validation on every mutation
- normalized errors
- no raw tokens to frontend
- idempotent publish/render where practical
