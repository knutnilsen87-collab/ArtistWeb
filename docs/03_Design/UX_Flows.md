---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# UX Flows

## Flow A — New release
```text
Dashboard → Create Release → Upload Audio/Cover → Metadata → Draft Created → Preview → Publish
```

DoD:
- user never wonders what is next
- autosave prevents loss
- missing requirements are shown clearly

## Flow B — Promo pack
```text
Release → Promo → Select Template → Generate Preview → Render → Review Assets → Download Pack
```

DoD:
- generated assets are previewable
- render progress is visible
- failure gives retry and fallback

## Flow C — Captions
```text
Release → Captions → Select Platform → Select Mode → Generate → Review → Approve
```

DoD:
- recommendations explain why
- user can edit before approving
- approved captions are attached to social plan

## Flow D — Launch checklist
```text
Release → Launch → Website Ready → Promo Ready → Captions Ready → Provider/Manual Ready → Publish/Schedule/Mark Done
```

DoD:
- no accidental social publish
- provider failure offers manual fallback
- status is clear per platform

## Flow E — Post-release learning
```text
Analytics → Review performance → Identify best template/caption/platform → Save style → Reuse next release
```

DoD:
- dashboard offers action-oriented insights
