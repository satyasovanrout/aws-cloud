<script lang="ts">
	import type { PageData } from './$types';
	let { data }: { data: PageData } = $props();

	function fmt(iso: string) {
		return new Date(iso).toLocaleString('en-US', {
			month: 'short',
			day: 'numeric',
			hour: '2-digit',
			minute: '2-digit'
		});
	}
</script>

<svelte:head>
	<title>aws-cloud · Dashboard</title>
</svelte:head>

<h1 class="page-title">Dashboard</h1>

<!-- DB status banner -->
{#if !data.dbStatus.ok}
	<div class="banner err">
		⚠️ Database unreachable — {data.dbStatus.message}. Run the schema.sql script and verify
		your DATABASE_URL in Azure App Service → Configuration.
	</div>
{:else}
	<div class="banner ok">✓ Azure SQL Database connected and healthy.</div>
{/if}

<!-- Stats row -->
<div class="stats">
	<div class="stat-card">
		<div class="stat-value">{data.deployments.length}</div>
		<div class="stat-label">Recent Deployments</div>
	</div>
	<div class="stat-card">
		<div class="stat-value">{data.config.length}</div>
		<div class="stat-label">Config Keys</div>
	</div>
	<div class="stat-card">
		<div class="stat-value" class:green={data.dbStatus.ok} class:red={!data.dbStatus.ok}>
			{data.dbStatus.ok ? 'UP' : 'DOWN'}
		</div>
		<div class="stat-label">Database Status</div>
	</div>
</div>

<!-- Deployment log -->
<section class="section">
	<h2>Deployment Log</h2>
	{#if data.deployments.length === 0}
		<p class="empty">
			No deployments recorded yet. The <code>DeploymentLog</code> table is empty — run
			<code>src/lib/server/schema.sql</code> against your Azure SQL database first.
		</p>
	{:else}
		<div class="table-wrap">
			<table>
				<thead>
					<tr>
						<th>Version</th>
						<th>Environment</th>
						<th>Deployed By</th>
						<th>Commit</th>
						<th>Deployed At</th>
					</tr>
				</thead>
				<tbody>
					{#each data.deployments as d}
						<tr>
							<td><code>{d.version}</code></td>
							<td><span class="badge">{d.environment}</span></td>
							<td>{d.deployed_by}</td>
							<td>
								{#if d.commit_sha}
									<code class="sha">{d.commit_sha.slice(0, 7)}</code>
								{:else}
									<span class="muted">—</span>
								{/if}
							</td>
							<td class="muted">{fmt(d.deployed_at)}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</section>

<!-- App config -->
<section class="section">
	<h2>App Config</h2>
	<p class="section-sub">
		Values stored in the <code>AppConfig</code> table. Update them via the Azure portal or SQL
		query editor.
	</p>
	{#if data.config.length === 0}
		<p class="empty">No config rows found. Run the schema.sql seed statements first.</p>
	{:else}
		<div class="table-wrap">
			<table>
				<thead>
					<tr>
						<th>Key</th>
						<th>Value</th>
						<th>Updated At</th>
					</tr>
				</thead>
				<tbody>
					{#each data.config as c}
						<tr>
							<td><code>{c.config_key}</code></td>
							<td>
								{#if c.config_value === 'true'}
									<span class="badge green">true</span>
								{:else if c.config_value === 'false'}
									<span class="badge grey">false</span>
								{:else}
									{c.config_value}
								{/if}
							</td>
							<td class="muted">{fmt(c.updated_at)}</td>
						</tr>
					{/each}
				</tbody>
			</table>
		</div>
	{/if}
</section>

<style>
	.page-title {
		font-size: 1.75rem;
		font-weight: 800;
		color: #1e4a8c;
		margin-bottom: 1.25rem;
	}

	.banner {
		padding: 0.75rem 1.25rem;
		border-radius: 8px;
		font-size: 0.9rem;
		font-weight: 500;
		margin-bottom: 1.5rem;
	}

	.banner.ok {
		background: #f0fdf4;
		color: #166534;
		border: 1px solid #bbf7d0;
	}

	.banner.err {
		background: #fef2f2;
		color: #991b1b;
		border: 1px solid #fecaca;
	}

	.stats {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
		gap: 1rem;
		margin-bottom: 2rem;
	}

	.stat-card {
		background: #fff;
		border: 1px solid #e2e8f0;
		border-radius: 10px;
		padding: 1.25rem;
		text-align: center;
	}

	.stat-value {
		font-size: 2rem;
		font-weight: 800;
		color: #1e4a8c;
		line-height: 1;
		margin-bottom: 0.4rem;
	}

	.stat-value.green {
		color: #166534;
	}

	.stat-value.red {
		color: #991b1b;
	}

	.stat-label {
		font-size: 0.8rem;
		color: #718096;
		text-transform: uppercase;
		letter-spacing: 0.05em;
	}

	.section {
		background: #fff;
		border: 1px solid #e2e8f0;
		border-radius: 12px;
		padding: 1.5rem;
		margin-bottom: 1.5rem;
	}

	.section h2 {
		font-size: 1.05rem;
		font-weight: 700;
		color: #1a202c;
		margin-bottom: 0.35rem;
	}

	.section-sub {
		font-size: 0.85rem;
		color: #718096;
		margin-bottom: 1rem;
	}

	.empty {
		font-size: 0.875rem;
		color: #718096;
		font-style: italic;
	}

	.table-wrap {
		overflow-x: auto;
	}

	table {
		width: 100%;
		border-collapse: collapse;
		font-size: 0.875rem;
	}

	th {
		text-align: left;
		padding: 0.5rem 0.75rem;
		border-bottom: 2px solid #e2e8f0;
		color: #4a5568;
		font-size: 0.78rem;
		text-transform: uppercase;
		letter-spacing: 0.05em;
		white-space: nowrap;
	}

	td {
		padding: 0.6rem 0.75rem;
		border-bottom: 1px solid #f1f5f9;
		vertical-align: middle;
	}

	tr:last-child td {
		border-bottom: none;
	}

	code {
		background: #f1f5f9;
		padding: 0.1rem 0.35rem;
		border-radius: 4px;
		font-size: 0.82em;
		color: #c7254e;
	}

	.sha {
		font-family: monospace;
		color: #1e4a8c;
	}

	.muted {
		color: #a0aec0;
	}

	.badge {
		display: inline-block;
		padding: 0.15rem 0.55rem;
		border-radius: 999px;
		font-size: 0.75rem;
		font-weight: 600;
		background: #eef4fb;
		color: #1e4a8c;
	}

	.badge.green {
		background: #f0fdf4;
		color: #166534;
	}

	.badge.grey {
		background: #f1f5f9;
		color: #64748b;
	}
</style>
