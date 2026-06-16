# Promo Rendering Engine Production Spec

## Purpose
Move from local deterministic promo placeholders to real platform-ready promo output.

## Technologies
- Remotion for React-based video templates.
- FFmpeg for final encode and audio muxing.
- Worker queue for async rendering.

## Required formats
- Instagram Reel: 1080x1920 MP4.
- TikTok: 1080x1920 MP4.
- YouTube Shorts: 1080x1920 MP4.
- Facebook Reel: 1080x1920 MP4.
- Story: 1080x1920 MP4.
- Square Feed: 1080x1080 MP4/PNG.
- Thumbnail: JPG/PNG.

## Template inputs
```ts
type PromoRenderInput = {
  artistName: string;
  title: string;
  audioUrl: string;
  coverUrl?: string;
  waveformData?: unknown;
  genre?: string;
  mood?: string;
  ctaText: string;
  themeTokens: Record<string, string>;
  durationSeconds: number;
  hookStartSeconds?: number;
};
```

## Initial templates
- Neon Cover Pulse.
- Vinyl Spin.
- Club Visualizer.
- Lyrics Flash.
- Out Now.
- Pre-save Countdown.

## Safety rules
- Keep text within safe zones.
- Do not render unconfirmed/generated title.
- Fallback to simpler template on render failure.
- Every render job must expose progress/status.

## DoD
- Generated MP4s exist and download.
- Correct dimensions.
- Correct audio included.
- Cover/title/artist included.
- Preview visible in Promo Studio.
