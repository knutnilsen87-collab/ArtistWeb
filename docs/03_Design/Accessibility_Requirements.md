---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Accessibility Requirements

## Public site
- Semantic HTML landmarks.
- Keyboard navigation for nav, player, release cards and CTAs.
- Sufficient contrast for text and controls.
- Visible focus states.
- Audio controls must be accessible.
- Images require alt text.
- Decorative visuals should be aria-hidden.
- Motion must respect reduced motion preference.

## Admin
- Forms have labels.
- Errors are associated with fields.
- Dropzone also supports file picker.
- Status messages are readable by assistive tech.
- Buttons describe actions clearly.
- Color is not the only status indicator.
- Long-running jobs show textual status.

## Motion
- Avoid motion that blocks task completion.
- Provide reduced motion mode.
- Admin motion should be subtle.
- Public site can be more expressive but must remain performant.

## Acceptance checks
- Tab through primary public and admin flows.
- Screen-reader labels for player and upload.
- No critical flow depends only on drag-and-drop.
