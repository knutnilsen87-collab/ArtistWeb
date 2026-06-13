---
project: Artist Web World / Echo Groove Launch OS
status: Private market-complete build specification for Codex
updated: 2026-06-13
owner: Echo Groove / West Security AS
codex_priority: high
---

# CI/CD Runbook

## CI checks
- install
- typecheck
- lint
- unit tests
- migration validation
- build

## Required commands
```bash
pnpm typecheck
pnpm lint
pnpm test
pnpm build
```

## Deploy steps
1. Run migrations.
2. Deploy web app.
3. Deploy worker.
4. Verify health endpoint.
5. Run smoke test.
6. Confirm worker can process a test job.

## Smoke test
- public homepage loads
- admin login works
- release list loads
- database reachable
- storage reachable
- worker reachable
