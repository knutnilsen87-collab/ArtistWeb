---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Artist Web World / Echo Groove Launch OS — Codex Build Pack

This package is a filled developer-ready specification for building the **private market-complete version** of Artist Web World, first as **Echo Groove Launch OS**.

The goal is not a public SaaS launch yet. The goal is to build the full product experience, with all market-version product functions, for private Echo Groove use first. If the product feels right and works in real releases, it can later be converted into a multi-artist SaaS.

## Product in one sentence
A premium artist website and release cockpit where an artist uploads one song and cover-art, then receives a complete release page, smartlink, promo pack, captions, platform-specific assets, social publishing/fallback flow, and analytics.

## Codex operating instruction
When coding from this package, prioritize documents in `00_START_HERE`, `04_Technical`, `05_Delivery`, and `06_QA`.

Every implementation task must preserve:
- private market-complete scope
- Echo Groove as first live artist
- future multi-artist readiness
- premium Calm Autopilot UX
- no accidental public/social publishing
- manual fallback when external APIs fail
- clean repo boundaries
- traceable release jobs and analytics events

## Build target
A production-quality private app that the owner can use for real Echo Groove releases before exposing the product to outside users.

## Not included in first private build
Public signup, billing, customer support tooling, team invitations, enterprise admin, marketplace, and self-serve tenant provisioning.
