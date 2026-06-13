---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# CTO / Developer Handoff

## Build target
Build Echo Groove Launch OS v1: a private market-complete version of Artist Web World.

## What matters most
The product must let the owner run a real release end-to-end. Do not optimize for public SaaS before this works.

## Must build
- public Echo Groove artist world
- release cockpit
- media upload
- audio player
- release publishing
- promo rendering
- promo pack download
- caption/hashtag assistant
- social manual fallback
- analytics dashboard
- readiness score
- Simple Mode and Power Mode

## Must defer
- public signup
- billing
- team invites
- customer support dashboard
- marketplace

## Highest-risk areas
- scope creep
- promo rendering infrastructure
- social provider assumptions
- poor admin UX
- hardcoded Echo Groove logic
- lack of job state visibility

## Developer rule
When uncertain, build the safest path that preserves the release workflow. Manual fallback beats blocked automation.
