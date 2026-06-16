# Error Handling and Recovery Spec

## Principle
No error message without a recovery action.

## Error shape
```ts
type AppError = {
  code: string;
  message: string;
  fixActions?: Array<'retry' | 'upload_new_file' | 'confirm_title' | 'download_fallback' | 'reconnect_provider'>;
};
```

## Common errors
### Invalid audio file
Message:
```txt
Use an MP3 or WAV audio file.
```
Action:
```txt
Choose another file
```

### Upload failed
Message:
```txt
The upload stopped before it finished. Your library was not changed.
```
Action:
```txt
Try again
```

### Temporary title
Message:
```txt
This looks like a temporary title. Set the final public track title before publishing.
```
Action:
```txt
Confirm title
```

### Provider not connected
Message:
```txt
Instagram is not connected yet. Your video and caption are ready for manual posting.
```
Actions:
```txt
Connect Instagram
Download video
Copy caption
```

## DoD
- All critical errors are visible.
- User knows next action.
- No silent failures.
