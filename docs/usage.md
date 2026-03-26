# Usage

## Run app

```bash
pnpm dev
```

Visit `http://localhost:5173`.

## Available routes

- `/` – main page (`src/routes/+page.svelte`)
- `/dashboard` – dashboard page (`src/routes/dashboard/+page.svelte`)
- `/api/health` – JSON health endpoint (`src/routes/api/health/+server.ts`)

## Storybook

```bash
pnpm storybook
```

- `src/stories/Button.stories.svelte`
- `src/stories/Header.stories.svelte`
- `src/stories/Page.stories.svelte`

## DB

- `src/lib/server/db.ts` and `src/lib/db.ts` may contain app-specific DB helpers.

## More

- [Architecture](./architecture.md)
- [Setup](./setup.md)
