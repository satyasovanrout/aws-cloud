# API Endpoints

## `/api/health`

Implementation in `src/routes/api/health/+server.ts`.

- Returns JSON status for health checks.
- Useful for Kubernetes readiness/liveness or monitoring.

## Add new endpoints

1. create `src/routes/api/<name>/+server.ts`
2. implement `GET`, `POST` etc.
3. export methods from the module.

## Related docs

- [Usage](./usage.md)
- [Architecture](./architecture.md)
