<script lang="ts">
	import { onMount } from 'svelte';
	import DownloadDialog from '#lib/components/DownloadDialog.svelte';
	import { getMessages } from '#lib/i18n.ts';
	import '#lib/landing/landing.css';
	import Compat from '#lib/sections/Compat.svelte';
	import DownloadSection from '#lib/sections/DownloadSection.svelte';
	import Features from '#lib/sections/Features.svelte';
	import Hero from '#lib/sections/Hero.svelte';
	import OpenSource from '#lib/sections/OpenSource.svelte';
	import Plugins from '#lib/sections/Plugins.svelte';
	import { fetchChangelog, fetchVersions, PRIMARY_CHANNEL, type Versions } from '#lib/versions.ts';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	const t = $derived(getMessages());

	// The prerendered data can be as old as the last deploy, so look for newer builds once the page is open.
	let fresh = $state<{ versions: Versions; changelog: string | null }>();
	const versions = $derived(fresh?.versions ?? data.versions);
	const changelog = $derived(fresh ? fresh.changelog : data.changelog);

	let dialog: DownloadDialog;
	const onDownload = (url: string) => dialog.open(url);
	const onChoose = (available: Versions) => dialog.choose(available);

	onMount(async () => {
		const latest = await fetchVersions(fetch);
		if (!latest) return;
		const changed = latest[PRIMARY_CHANNEL].changelog !== data.versions?.[PRIMARY_CHANNEL].changelog;
		fresh = {
			versions: latest,
			changelog: changed || !data.changelog ? await fetchChangelog(fetch, latest[PRIMARY_CHANNEL]) : data.changelog
		};
	});
</script>

<svelte:head>
	<title>{t.meta.title}</title>
	<meta name="description" content={t.meta.description} />
	<meta property="og:type" content="website" />
	<meta property="og:site_name" content="Project StarLight" />
	<meta property="og:title" content={t.meta.title} />
	<meta property="og:description" content={t.meta.description} />
	<meta name="theme-color" media="(prefers-color-scheme: light)" content="#eff1f4" />
	<meta name="theme-color" media="(prefers-color-scheme: dark)" content="#101114" />
	<link
		rel="stylesheet"
		href="https://cdn.jsdelivr.net/gh/wanteddev/wanted-sans@v1.0.3/packages/wanted-sans/fonts/webfonts/variable/split/WantedSansVariable.min.css"
		crossorigin="anonymous"
	/>
</svelte:head>

<div class="landing">
	<Hero {versions} {onChoose} />
	<Features />
	<Compat />
	<Plugins />
	<OpenSource />
	<DownloadSection {versions} {changelog} {onDownload} />
	<DownloadDialog bind:this={dialog} />
</div>
