# Architecture

This is a SvelteKit-based application with the following architecture:

- `svelte.config.js` and `vite.config.ts` for build setup
- `src/app.html` for HTML wrapper
- `src/routes` for routing and endpoints
- `src/lib` for shared library code (DB, utilities)
- `src/stories` for Storybook component-driven UI dev

## Server routes

- `src/routes/api/health/+server.ts` returns a health check response.

## UI pages

- Main app: `src/routes/+page.svelte`
- Dashboard: `src/routes/dashboard/+page.svelte` and `+page.server.ts`

## Package scripts

- `pnpm dev` - local server
- `pnpm build` - production build
- `pnpm storybook` - launch Storybook
- `pnpm lint` - Prettier + ESLint

## Related docs

- [Overview](./overview.md)
- [Setup](./setup.md)
- [Usage](./usage.md)
