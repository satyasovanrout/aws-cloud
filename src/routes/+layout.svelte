<script lang="ts">
	import type { Snippet } from 'svelte';

	interface Props {
		children: Snippet;
	}

	const { children }: Props = $props();
</script>

<svelte:head>
	<title>aws-cloud</title>
</svelte:head>

<nav>
	<a href="/">Home</a>
	<span>aws-cloud</span>
</nav>

<main>
	{@render children()}
</main>

<style>
	:global(*, *::before, *::after) {
		box-sizing: border-box;
		margin: 0;
		padding: 0;
	}

	:global(body) {
		font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
		background: #f8fafc;
		color: #1e293b;
		line-height: 1.6;
	}

	nav {
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 2rem;
		height: 56px;
		background: #1e4a8c;
		color: white;
	}

	nav a {
		color: white;
		text-decoration: none;
		font-weight: 500;
	}

	nav a:hover {
		text-decoration: underline;
	}

	nav span {
		font-weight: 600;
		font-size: 1.1rem;
		letter-spacing: 0.02em;
	}

	main {
		max-width: 1100px;
		margin: 2rem auto;
		padding: 0 1.5rem;
	}
</style>
