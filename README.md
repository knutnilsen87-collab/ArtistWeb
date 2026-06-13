# Artist Web World / Echo Groove Launch OS

Private market-complete build for Echo Groove first, future SaaS-ready later.

## Apps

- `apps/web` - public artist world and admin release cockpit.
- `apps/worker` - local worker placeholder for background render/provider jobs.

## Core Commands

```bash
npm install
npm run dev
npm run build
npm run typecheck
npm test
```

## Local Development

The private v1 runs without external services by default:

- App data is stored in `apps/web/data/data.json`.
- Uploaded files are stored in `apps/web/public/uploads`.
- Generated promo assets are stored in `apps/web/public/generated`.
- `prisma/schema.prisma` documents the Postgres target schema for production.

Open `http://localhost:3000` for the public Echo Groove site and `http://localhost:3000/admin` for the private cockpit.
