# Deployment and Environment Spec

## Environments
- Local dev.
- Staging.
- Production.

## Required env vars
```txt
DATABASE_URL=
STORAGE_BUCKET=
STORAGE_ACCESS_KEY=
STORAGE_SECRET_KEY=
APP_URL=
ENCRYPTION_KEY=
```

Future:
```txt
META_CLIENT_ID=
META_CLIENT_SECRET=
TIKTOK_CLIENT_ID=
TIKTOK_CLIENT_SECRET=
YOUTUBE_CLIENT_ID=
YOUTUBE_CLIENT_SECRET=
```

## Local launcher
Use existing:
```txt
C:\aww-run\Start Artist Web World.bat
```

## Staging requirements
- Auth enabled.
- Storage configured.
- DB backups.
- Error logging.
- No real social publish unless explicitly enabled.

## Production requirements
- HTTPS.
- Domain configured.
- Secure env management.
- Backup/restore tested.
- Upload/render/social monitoring.
