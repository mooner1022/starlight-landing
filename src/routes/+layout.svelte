<script lang="ts">
	import { page } from '$app/state';
	import '../app.css';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link
		rel="stylesheet"
		href="https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500&display=swap"
	/>
	<!-- The landing page brings its own. -->
	{#if page.route.id !== '/[[lang=lang]]'}<meta name="theme-color" content="#0b0e1d" />{/if}
</svelte:head>

{@render children()}
