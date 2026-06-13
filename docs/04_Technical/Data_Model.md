---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Data Model

## Design goals
- Works for one private artist now.
- Supports multiple artists later.
- Avoids hardcoding Echo Groove into shared structures.
- Stores all generated outputs as durable assets.
- Makes workflow state observable.
- Keeps provider tokens secure.

## Required IDs
Every major table should include UUID primary keys.

## Multi-artist readiness
All artist-owned records include `artist_id`, including:
- releases
- tracks
- media_assets
- campaigns
- promo_assets
- caption_sets
- social_posts
- analytics_events
- provider_connections

## JSON fields
Use JSONB for flexible metadata:
- artist theme tokens
- media metadata
- caption variants
- provider payload summaries
- analytics event properties
- template config

## State fields
Use enums or constrained text values for:
- release.status
- media_asset.status
- render_job.status
- campaign.status
- social_post.status
- provider_connection.status

## Deletion policy
Prefer soft delete/archive for releases and media used by campaigns. Avoid deleting source media automatically.
