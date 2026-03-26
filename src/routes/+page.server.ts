import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async () => {
	// Verify DB connectivity on page load (shows status on the home page)
	let dbStatus: 'connected' | 'disconnected' = 'disconnected';
	let dbError: string | null = null;

	try {
		// Only attempt DB connection when credentials are configured
		const hasDbConfig =
			process.env.DB_SERVER &&
			process.env.DB_NAME &&
			process.env.DB_USER &&
			process.env.DB_PASSWORD;

		if (hasDbConfig) {
			const { getPool } = await import('$lib/db.js');
			await getPool();
			dbStatus = 'connected';
		}
	} catch (err) {
		dbError = err instanceof Error ? err.message : String(err);
		console.error('[page] DB connection check failed:', dbError);
	}

	return {
		dbStatus,
		dbError,
		environment: process.env.NODE_ENV ?? 'development'
	};
};
