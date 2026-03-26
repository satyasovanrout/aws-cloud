/**
 * GET /api/health
 * Used by Azure Monitor availability tests and load balancer health checks.
 * Returns 200 when the app is running, 503 if the DB is unreachable.
 */

import { json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	const start = Date.now();
	let dbOk = false;
	let dbError: string | null = null;

	try {
		const hasDbConfig =
			process.env.DB_SERVER &&
			process.env.DB_NAME &&
			process.env.DB_USER &&
			process.env.DB_PASSWORD;

		if (hasDbConfig) {
			const { query } = await import('$lib/db.js');
			await query('SELECT 1 AS alive');
			dbOk = true;
		}
	} catch (err) {
		dbError = err instanceof Error ? err.message : String(err);
	}

	const status = {
		status: dbError ? 'degraded' : 'ok',
		timestamp: new Date().toISOString(),
		uptime: process.uptime(),
		responseTimeMs: Date.now() - start,
		environment: process.env.NODE_ENV ?? 'unknown',
		services: {
			database: {
				status: dbOk ? 'ok' : dbError ? 'error' : 'unconfigured',
				...(dbError && { error: dbError })
			}
		}
	};

	return json(status, {
		status: dbError ? 503 : 200,
		headers: {
			'Cache-Control': 'no-store'
		}
	});
};
