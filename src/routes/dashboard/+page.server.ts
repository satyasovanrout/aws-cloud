import type { PageServerLoad } from './$types';
import { query, healthCheck } from '$lib/server/db';

interface DeploymentRow {
	id: number;
	version: string;
	environment: string;
	deployed_by: string;
	deployed_at: Date;
	commit_sha: string | null;
	notes: string | null;
}

interface ConfigRow {
	config_key: string;
	config_value: string;
	updated_at: Date;
}

export const load: PageServerLoad = async () => {
	const db = await healthCheck().catch(() => ({ ok: false, message: 'unreachable' }));

	if (!db.ok) {
		return {
			dbStatus: db,
			deployments: [],
			config: []
		};
	}

	const [deployments, config] = await Promise.all([
		query<DeploymentRow>(
			'SELECT TOP 10 * FROM DeploymentLog ORDER BY deployed_at DESC'
		).catch(() => [] as DeploymentRow[]),
		query<ConfigRow>(
			'SELECT * FROM AppConfig ORDER BY config_key ASC'
		).catch(() => [] as ConfigRow[])
	]);

	return {
		dbStatus: db,
		deployments: deployments.map((d) => ({
			...d,
			deployed_at: d.deployed_at.toISOString()
		})),
		config: config.map((c) => ({
			...c,
			updated_at: c.updated_at.toISOString()
		}))
	};
};
