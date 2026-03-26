/**
 * src/lib/db.ts
 * Azure SQL Database connection pool using mssql.
 * A single pool is reused across all server-side requests.
 */

import sql from 'mssql';

// ── Config ──────────────────────────────────────────────────────────────────
const config: sql.config = {
	server: process.env.DB_SERVER ?? '',
	port: Number(process.env.DB_PORT ?? 1433),
	database: process.env.DB_NAME ?? '',
	user: process.env.DB_USER ?? '',
	password: process.env.DB_PASSWORD ?? '',
	options: {
		encrypt: true,           // Required for Azure SQL
		trustServerCertificate: false,
		enableArithAbort: true
	},
	pool: {
		max: 10,
		min: 0,
		idleTimeoutMillis: 30_000
	},
	connectionTimeout: 30_000,
	requestTimeout: 30_000
};

// ── Singleton pool ───────────────────────────────────────────────────────────
let pool: sql.ConnectionPool | null = null;

export async function getPool(): Promise<sql.ConnectionPool> {
	if (pool && pool.connected) return pool;

	pool = new sql.ConnectionPool(config);

	pool.on('error', (err) => {
		console.error('[db] Pool error:', err);
		pool = null; // Force reconnect on next call
	});

	await pool.connect();
	console.log('[db] Connected to Azure SQL Database');
	return pool;
}

/**
 * Run a parameterised query and return all rows.
 *
 * @example
 * const rows = await query<{ id: number; name: string }>(
 *   'SELECT id, name FROM users WHERE active = @active',
 *   { active: true }
 * );
 */
export async function query<T = Record<string, unknown>>(
	text: string,
	params: Record<string, unknown> = {}
): Promise<T[]> {
	const p = await getPool();
	const request = p.request();

	for (const [key, value] of Object.entries(params)) {
		request.input(key, value);
	}

	const result = await request.query<T>(text);
	return result.recordset;
}

/**
 * Run a query and return only the first row, or null.
 */
export async function queryOne<T = Record<string, unknown>>(
	text: string,
	params: Record<string, unknown> = {}
): Promise<T | null> {
	const rows = await query<T>(text, params);
	return rows[0] ?? null;
}

/**
 * Run a query that doesn't return rows (INSERT / UPDATE / DELETE).
 * Returns the number of rows affected.
 */
export async function execute(
	text: string,
	params: Record<string, unknown> = {}
): Promise<number> {
	const p = await getPool();
	const request = p.request();

	for (const [key, value] of Object.entries(params)) {
		request.input(key, value);
	}

	const result = await request.query(text);
	return result.rowsAffected[0] ?? 0;
}
