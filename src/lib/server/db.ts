/**
 * Azure SQL Database connection pool
 * Uses the mssql driver with a lazy singleton so the pool is only
 * created once across all server-side requests.
 *
 * Reads DATABASE_URL from the environment (set in Azure App Service
 * Configuration → Connection strings, or in your local .env file).
 */

import sql from 'mssql';
import { env } from '$env/dynamic/private';

// ── Parse the ADO.NET-style connection string from Azure ──────────────
function parseConnectionString(cs: string): sql.config {
	const get = (key: string): string => {
		const match = cs.match(new RegExp(`${key}=([^;]+)`, 'i'));
		if (!match) throw new Error(`DATABASE_URL missing key: ${key}`);
		return match[1].trim();
	};

	const server = get('Server').replace(/^tcp:/, '').split(',')[0];
	const port = parseInt(get('Server').split(',')[1] ?? '1433', 10);

	return {
		server,
		port,
		database: get('(?:Initial Catalog|Database)'),
		user: get('User (?:ID|Id)'),
		password: get('Password'),
		options: {
			encrypt: true,
			trustServerCertificate: false,
			connectTimeout: 30_000,
			requestTimeout: 30_000
		},
		pool: {
			max: 10,
			min: 0,
			idleTimeoutMillis: 30_000
		}
	};
}

// ── Singleton pool ────────────────────────────────────────────────────
let _pool: sql.ConnectionPool | null = null;
let _poolPromise: Promise<sql.ConnectionPool> | null = null;

export async function getPool(): Promise<sql.ConnectionPool> {
	if (_pool?.connected) return _pool;

	if (!_poolPromise) {
		const connectionString = env.DATABASE_URL;
		if (!connectionString) {
			throw new Error(
				'DATABASE_URL environment variable is not set. ' +
					'Add it in Azure App Service → Configuration → Connection strings.'
			);
		}
		const config = parseConnectionString(connectionString);
		_poolPromise = new sql.ConnectionPool(config)
			.connect()
			.then((pool) => {
				_pool = pool;
				console.log('[db] Connected to Azure SQL Database');
				return pool;
			})
			.catch((err) => {
				_poolPromise = null;
				throw err;
			});
	}

	return _poolPromise;
}

/**
 * Run a parameterised query and return all rows.
 *
 * @example
 * const rows = await query<{ id: number; name: string }>(
 *   'SELECT id, name FROM Users WHERE active = @active',
 *   { active: true }
 * );
 */
export async function query<T>(
	text: string,
	params: Record<string, unknown> = {}
): Promise<T[]> {
	const pool = await getPool();
	const request = pool.request();

	for (const [key, value] of Object.entries(params)) {
		request.input(key, value);
	}

	const result = await request.query<T>(text);
	return result.recordset;
}

/**
 * Check whether the database connection is healthy.
 * Returns true on success, false + error message on failure.
 */
export async function healthCheck(): Promise<{ ok: boolean; message: string }> {
	try {
		await query('SELECT 1 AS ping');
		return { ok: true, message: 'Database connection healthy' };
	} catch (err) {
		const message = err instanceof Error ? err.message : String(err);
		return { ok: false, message };
	}
}
