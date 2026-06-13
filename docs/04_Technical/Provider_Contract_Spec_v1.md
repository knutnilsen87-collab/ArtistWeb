---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Provider Contract Spec v1

## Purpose
Normalize platform-specific social publishing and analytics behavior behind a stable internal interface.

## Interface

```ts
export interface SocialProvider {
  platform: "instagram" | "facebook" | "tiktok" | "youtube" | "manual";
  connect(input: ConnectInput): Promise<AuthUrlResult>;
  refreshToken(connectionId: string): Promise<ProviderHealth>;
  probe(connectionId: string): Promise<ProviderHealth>;
  verifyPost(input: VerifyPostInput): Promise<VerifyPostResult>;
  publishPost(input: PublishPostInput): Promise<PublishPostResult>;
  schedulePost?(input: SchedulePostInput): Promise<SchedulePostResult>;
  getAnalytics?(input: ProviderAnalyticsInput): Promise<ProviderAnalyticsResult>;
}
```

## Required behavior
- Never expose raw tokens to frontend.
- Return normalized errors.
- Support probe where possible.
- Support verify before publish.
- Store provider post IDs.
- Respect platform rules and rate limits.
- Return manual fallback when API is unavailable or not approved.

## Manual provider
Manual is a first-class provider.

It supports:
- copy caption
- download asset
- open platform link
- mark as posted
- paste URL
- add manual metrics

## Initial providers
1. Manual/download provider
2. Meta provider: Instagram/Facebook
3. TikTok provider
4. YouTube provider

## Provider status values
- disconnected
- connected
- degraded
- verify_required
- failed
- manual_only

## Fallback rule
If provider publishing fails, generated assets and approved captions must remain available for manual download/use.
