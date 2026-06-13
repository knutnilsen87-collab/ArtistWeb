---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Design System

## First showcase
Echo Groove dark premium neon universe.

## Brand tokens

```css
:root {
  --bg-base: #120422;
  --bg-deep: #07020f;
  --bg-gradient: radial-gradient(circle at 50% 25%, #2a0a4a 0%, #120422 72%, #07020f 100%);
  --neon-cyan: #00F3FF;
  --neon-magenta: #FF00FF;
  --neon-violet: #8A2BFF;
  --text-primary: #FFFFFF;
  --text-muted: rgba(255,255,255,0.64);
  --text-faint: rgba(255,255,255,0.42);
  --surface-glass: rgba(255,255,255,0.035);
  --surface-glass-strong: rgba(255,255,255,0.07);
  --surface-border: rgba(255,255,255,0.10);
  --radius-lg: 24px;
  --radius-md: 16px;
  --radius-pill: 999px;
  --blur-glass: 24px;
}
```

## Typography
- Display: Outfit 300/500/700 or equivalent.
- Body: Inter 400/500/700 or equivalent.
- UI labels: uppercase, subtle tracking.
- Avoid tiny low-contrast text.

## Component style
- Dark premium base.
- Glass cards with subtle border.
- Neon only for action, active state, focus, and music energy.
- Large calm spacing.
- Minimal but expressive motion.

## Calm Luxury Admin Recipe
Use 80% calm and 20% energy:
- calm dashboard surfaces
- one strong CTA
- subtle status glow
- clear progress states
- no decorative chaos in admin

## Public Artist World Recipe
Use cinematic, immersive energy:
- hero visual
- audio waveform/vinyl motifs
- latest releases
- persistent player
- neon CTA
- motion synced to music where practical

## Reusability rule
All artist-specific styling must be theme-token based. Shared components must not hardcode Echo Groove names, copy, or colors except through seed data/theme config.
