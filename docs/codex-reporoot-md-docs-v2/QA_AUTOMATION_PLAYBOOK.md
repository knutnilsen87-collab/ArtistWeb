# QA Automation Playbook

## Purpose
Make Codex verify functionality instead of only HTTP/build success.

## Required checks after code changes
```bash
npm ls next
npm ls react react-dom
npm ls typescript
npm run typecheck
npm run lint
npm test
npm run build
```

## Browser flows to automate/manual-test
### Audio upload
- upload .wav/.mp3
- invalid file rejection
- audio appears in library
- no release auto-created

### Publish to site
- create website placement
- frontend renders item
- audio plays
- unpublish hides item

### Create release
- selected audio starts release wizard
- title confirmation gate works

### Promo
- generate assets
- preview/download/copy captions

### Layout
- no horizontal overflow desktop/mobile
- sidebar readable

## Status bundle rule
Status must include exact evidence, not vague claims.
