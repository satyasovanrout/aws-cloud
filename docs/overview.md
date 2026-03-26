# Project Overview

**aws-cloud** is a SvelteKit web application using TypeScript, Vite, and Storybook.

## Key files and folders

- `src/routes/+page.svelte` – app main page
- `src/routes/dashboard` – dashboard page and server logic
- `src/routes/api/health/+server.ts` – health check endpoint
- `src/stories` – component stories for UI development
- `src/lib/server/db.ts` + `src/lib/db.ts` – DB helper files
- `static/robots.txt`, `src/app.html` – static and app template

## Features

- Fast local development: `pnpm dev`
- Lint/format: `pnpm lint`, `pnpm format`
- Storybook: `pnpm storybook`
- Production build: `pnpm build`

## Next

- [Setup and Installation](./setup.md)
- [Usage](./usage.md)
- [Architecture](./architecture.md)
