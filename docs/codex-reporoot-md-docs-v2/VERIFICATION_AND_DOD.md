# Verification and Definition of Done

## Golden rule
Do not claim success from build/HTTP smoke alone. Verify real browser/admin user flows.

## Required commands
Run before stopping if code changed:

```bash
npm ls next
npm ls react react-dom
npm ls typescript
npm run typecheck
npm run lint
npm test
npm run build
```

## Required browser checks
### Audio upload to library
1. Open `/admin`.
2. Go to Audio section.
3. Upload a valid `.mp3` or `.wav`.
4. Confirm upload success UI.
5. Confirm audio appears in Audio Library.
6. Confirm no full Release is automatically created.
7. Confirm audio can be previewed or has a play action.
8. Confirm actions include Publish to artist site and Create release.

### Title confirmation
1. Upload file with generated/test-like name.
2. Confirm UI asks to set final public title before publishing.

### Publish to artist site
1. Select an Audio Library item.
2. Click Publish to artist site.
3. Confirm display title.
4. Choose placement.
5. Preview card/vinyl/player item.
6. Publish.
7. Confirm frontend shows item.
8. Confirm vinyl/player plays correct audio.
9. Confirm unpublish removes item.

### Create release from audio
1. Select an Audio Library item.
2. Click Create release.
3. Confirm release wizard starts.
4. Confirm release references selected audio.
5. Confirm AudioTrack still remains in Audio Library.

### Layout
1. Confirm no horizontal overflow on desktop.
2. Confirm no horizontal overflow on mobile.
3. Confirm sidebar remains compact and usable.

## Done criteria
- Audio upload creates Audio Library item only.
- Release creation is explicit.
- Publish to artist site is separate from Create release.
- Frontend renders published placements from data.
- Ugly generated titles are gated before public display.
- Status bundle updated with exact verification evidence.
