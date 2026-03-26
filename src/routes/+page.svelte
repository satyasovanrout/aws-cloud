<script lang="ts">
	import type { PageData } from './$types';

	const { data }: { data: PageData } = $props();

	const steps = [
		{ label: 'Resource Group', done: true },
		{ label: 'Azure SQL Database', done: data.dbStatus === 'connected' },
		{ label: 'Azure App Service', done: false },
		{ label: 'GitHub Actions CI/CD', done: false },
		{ label: 'App Settings', done: false },
		{ label: 'Monitoring', done: false },
		{ label: 'SSL / Azure AD', done: false }
	];
</script>

<h1>Welcome to SvelteKit</h1>
<p>Visit <a href="https://svelte.dev/docs/kit">svelte.dev/docs/kit</a> to read the documentation</p>

<svelte:head>
	<title>aws-cloud — Azure Deployment</title>
</svelte:head>

<section class="hero">
	<h1>aws-cloud</h1>
	<p>SvelteKit &bull; Azure SQL Database &bull; Azure App Service &bull; GitHub Actions</p>
	<span class="badge env">{data.environment}</span>
</section>

<!-- DB Status Banner -->
<div class="status-card {data.dbStatus}">
	<div class="status-dot"></div>
	<div>
		<strong>Azure SQL Database</strong>
		{#if data.dbStatus === 'connected'}
			<span>Connected successfully</span>
		{:else if data.dbError}
			<span class="error-msg">{data.dbError}</span>
		{:else}
			<span>Not configured — add DB_SERVER, DB_NAME, DB_USER, DB_PASSWORD to your App Settings</span
			>
		{/if}
	</div>
</div>

<!-- Deployment Checklist -->
<section class="checklist-section">
	<h2>Deployment Checklist</h2>
	<ul class="checklist">
		{#each steps as step}
			<li class:done={step.done}>
				<span class="check">{step.done ? '✓' : '○'}</span>
				{step.label}
			</li>
		{/each}
	</ul>
</section>

<!-- Quick Links -->
<section class="links-section">
	<h2>Azure Portal Quick Links</h2>
	<div class="links-grid">
		<a href="https://portal.azure.com" target="_blank" rel="noopener">Azure Portal</a>
		<a
			href="https://portal.azure.com/#view/HubsExtension/BrowseResource/resourceType/Microsoft.Sql%2Fservers%2Fdatabases"
			target="_blank"
			rel="noopener">SQL Databases</a
		>
		<a
			href="https://portal.azure.com/#view/HubsExtension/BrowseResource/resourceType/Microsoft.Web%2Fsites"
			target="_blank"
			rel="noopener">App Services</a
		>
		<a href="/api/health">Health Check API</a>
	</div>
</section>

<style>
	.hero {
		background: linear-gradient(135deg, #1e4a8c 0%, #2e75b6 100%);
		color: white;
		border-radius: 12px;
		padding: 2.5rem 2rem;
		margin-bottom: 1.5rem;
	}

	.hero h1 {
		font-size: 2.2rem;
		font-weight: 700;
		margin-bottom: 0.4rem;
	}

	.hero p {
		opacity: 0.85;
		font-size: 1rem;
		margin-bottom: 1rem;
	}

	.badge {
		display: inline-block;
		padding: 0.2rem 0.7rem;
		border-radius: 999px;
		font-size: 0.75rem;
		font-weight: 600;
		background: rgba(255, 255, 255, 0.2);
		color: white;
		letter-spacing: 0.05em;
		text-transform: uppercase;
	}

	/* DB Status card */
	.status-card {
		display: flex;
		align-items: flex-start;
		gap: 1rem;
		padding: 1rem 1.25rem;
		border-radius: 10px;
		margin-bottom: 1.5rem;
		border: 1px solid #e2e8f0;
		background: #f8fafc;
	}

	.status-card.connected {
		border-color: #86efac;
		background: #f0fdf4;
	}

	.status-card.disconnected {
		border-color: #fcd34d;
		background: #fffbeb;
	}

	.status-dot {
		width: 12px;
		height: 12px;
		border-radius: 50%;
		margin-top: 4px;
		flex-shrink: 0;
		background: #94a3b8;
	}

	.connected .status-dot {
		background: #22c55e;
	}
	.disconnected .status-dot {
		background: #f59e0b;
	}

	.status-card strong {
		display: block;
		margin-bottom: 0.2rem;
	}

	.status-card span {
		font-size: 0.9rem;
		color: #475569;
	}

	.error-msg {
		color: #dc2626 !important;
	}

	/* Checklist */
	.checklist-section,
	.links-section {
		background: white;
		border: 1px solid #e2e8f0;
		border-radius: 10px;
		padding: 1.5rem;
		margin-bottom: 1.5rem;
	}

	h2 {
		font-size: 1.1rem;
		font-weight: 600;
		margin-bottom: 1rem;
		color: #1e4a8c;
	}

	.checklist {
		list-style: none;
		display: flex;
		flex-direction: column;
		gap: 0.5rem;
	}

	.checklist li {
		display: flex;
		align-items: center;
		gap: 0.75rem;
		padding: 0.5rem 0.75rem;
		border-radius: 6px;
		background: #f8fafc;
		font-size: 0.95rem;
		color: #475569;
	}

	.checklist li.done {
		background: #f0fdf4;
		color: #166534;
	}

	.check {
		font-weight: 700;
		width: 18px;
		text-align: center;
		color: #94a3b8;
	}

	.done .check {
		color: #22c55e;
	}

	/* Links grid */
	.links-grid {
		display: grid;
		grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
		gap: 0.75rem;
	}

	.links-grid a {
		display: block;
		padding: 0.65rem 1rem;
		border-radius: 8px;
		background: #eff6ff;
		color: #1e4a8c;
		text-decoration: none;
		font-size: 0.9rem;
		font-weight: 500;
		border: 1px solid #bfdbfe;
		transition: background 0.15s;
	}

	.links-grid a:hover {
		background: #dbeafe;
	}
</style>
