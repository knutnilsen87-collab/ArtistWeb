---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# Local Setup Guide

## Expected tools
- Node.js LTS
- pnpm
- PostgreSQL
- Redis if using BullMQ
- FFmpeg
- Git

## Setup steps
```bash
pnpm install
cp .env.example .env
pnpm db:migrate
pnpm db:seed
pnpm dev
```

## Worker
```bash
pnpm worker:dev
```

## Required environment variables
- DATABASE_URL
- AUTH_SECRET or provider auth keys
- STORAGE_ENDPOINT
- STORAGE_ACCESS_KEY_ID
- STORAGE_SECRET_ACCESS_KEY
- STORAGE_BUCKET
- REDIS_URL
- PUBLIC_SITE_URL

## Development seed
Seed must create:
- Echo Groove artist
- theme tokens
- sample release
- sample smartlink destinations
- promo template records
