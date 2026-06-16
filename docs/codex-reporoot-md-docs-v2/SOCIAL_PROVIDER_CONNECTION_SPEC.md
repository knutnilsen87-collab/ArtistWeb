# Social Provider Connection Spec

## Purpose
Define how social profiles will later be connected without breaking manual fallback.

## Platforms
- Instagram.
- Facebook.
- TikTok.
- YouTube Shorts.

## Current MVP rule
Manual fallback first. Do not block campaign creation if no providers are connected.

## Provider connection flow
```txt
Settings → Social Accounts → Connect Platform → OAuth → Verify Permissions → Ready
```

## Provider state
```txt
Not connected
Connected
Needs reconnect
Permission missing
Ready to publish
Publish unavailable
```

## SocialPost state
```txt
Draft
Ready
Scheduled
Needs Connection
Published
Failed
```

## Security
- Store tokens encrypted.
- Never expose tokens client-side.
- Audit social publish actions.

## Error UX
If provider missing:
```txt
Instagram is not connected yet. Your video and caption are ready for manual posting.
```

Actions:
- Connect Instagram.
- Download video.
- Copy caption.

## DoD
- Provider architecture exists.
- Manual fallback never breaks.
- Connection state visible.
- No accidental post.
