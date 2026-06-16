# White Label and Gated Content Spec

## Purpose
Allow unpublished/exclusive audio to be shown as locked/gated content on the artist site.

## Use cases
- Unreleased track.
- Fan club exclusive.
- DJ promo download.
- Email capture.
- Private preview.

## Flow
```txt
Audio Library
→ select audio
→ Make White Label
→ choose gate type
→ preview locked vinyl
→ publish gated placement
```

## Gate types
- Email unlock.
- Password/private link.
- Fan club only later.

## Frontend behavior
- Shows locked vinyl/card.
- User enters email to listen/unlock.
- Email stored in community list.

## DoD
- Audio can be marked White Label.
- Frontend shows locked state.
- Manual unlock flow or placeholder documented.
