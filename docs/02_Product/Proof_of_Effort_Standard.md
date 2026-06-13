---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Proof of Effort Standard

## Purpose
The product should prove effort by producing visible, useful outputs at every stage.

## Required visible proof
- Uploaded audio appears with metadata and playback.
- Cover art appears in preview immediately.
- Release readiness score updates as requirements are met.
- Promo jobs show progress and completion.
- Captions explain why they were recommended.
- Social status shows planned, scheduled, posted, failed, or manual.
- Analytics show what has and has not been measured.

## Codex implementation rule
Never hide work behind a spinner without persistent job state. Long-running tasks must have job records, timestamps, status, and retry/failure details.
