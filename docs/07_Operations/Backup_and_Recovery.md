---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Backup and Recovery

## Backups
- Daily PostgreSQL backup.
- Object storage lifecycle/backup policy.
- Export critical release metadata periodically.
- Keep promo source files and rendered outputs.

## Recovery scenarios
### Lost database
Restore latest database backup, verify media asset records match storage.

### Lost rendered promo asset
Re-render from release metadata and source media.

### Failed publish
Unpublish or rollback release status to draft/ready.

### Failed social publish
Use manual fallback. Do not alter website release status.

### Corrupt upload
Keep failed asset record, allow replacement upload.
