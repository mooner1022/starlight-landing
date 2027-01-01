<script lang="ts">
	import Changelog from '#lib/components/Changelog.svelte';
	import Icon from '#lib/components/Icon.svelte';
	import Cloud from '#lib/landing/Cloud.svelte';
	import { parseChangelog } from '#lib/changelog.ts';
	import { getLocale, getMessages } from '#lib/i18n.ts';
	import { docsHref } from '#lib/paths.ts';
	import { CHANNELS, changelogPageUrl, PLAY_STORE_URL, PRIMARY_CHANNEL, type Versions } from '#lib/versions.ts';

	let {
		versions,
		changelog,
		onDownload
	}: {
		versions: Versions | null;
		changelog: string | null;
		onDownload: (url: string) => void;
	} = $props();

	const locale = $derived(getLocale());
	const t = $derived(getMessages().download);
	const latest = $derived.by(() => {
		if (!changelog) return undefined;
		// The file of a single release may leave out the `## version` line the parser starts from.
		const titled = /^## /m.test(changelog) ? changelog : `## ${versions?.[PRIMARY_CHANNEL].version ?? ''}\n${changelog}`;
		return parseChangelog(titled)[0];
	});
</script>

<section id="download" class="download">
	<div class="container">
		<h2>{t.title}</h2>
		<p class="text">
			{t.lead}
			<a class="text-link" href={docsHref(locale, 'app/start/install')}>{t.guide}</a>
		</p>

		<div class="editions">
			<div class="cloud"><Cloud rows={['00000011', '00000121', '00012321', '00123420', '01233310', '12332000', '12210000', '01100000']} /></div>
			<div class="apk">
				<div>
					<h3>{t.apk.title}</h3>
					<p class="about">{t.apk.body}</p>
				</div>
				{#if versions}
					<ul>
						{#each CHANNELS as channel (channel)}
							{@const version = versions[channel]}
							<li>
								<div>
									<h4>{t.channels[channel].name} <span>{version.version}</span></h4>
									<p>{t.channels[channel].body}</p>
								</div>
								<a
									class="button {channel === PRIMARY_CHANNEL ? 'primary' : 'plain'}"
									href={version.downloadUrl}
									aria-label="{t.channels[channel].name} {version.version} {t.get}"
									onclick={() => onDownload(version.downloadUrl)}
								>
									{t.get}
								</a>
							</li>
						{/each}
					</ul>
				{:else}
					<p class="status">{t.unavailable}</p>
				{/if}
			</div>

			<div class="play">
				<div>
					<h3>{t.play.name}</h3>
					<p class="about">{t.play.body}</p>
				</div>
				<a class="button plain" href={PLAY_STORE_URL} rel="noopener">{t.play.get}</a>
			</div>
		</div>
		<p class="both">{t.both}</p>

		{#if versions}
			<details>
				<summary><Icon name="chevronDown" />{t.changelogTitle}{#if latest}<span>{latest.title}</span>{/if}</summary>
				<!-- Following a link to something inside a closed `details` opens it. -->
				<div id="changes" class="changes">
					{#if t.changelogNote}<p class="status">{t.changelogNote}</p>{/if}
					{#if latest}
						<Changelog release={latest} />
					{:else}
						<p class="status">{t.changelogUnavailable}</p>
					{/if}
					<a class="text-link" href={changelogPageUrl(versions[PRIMARY_CHANNEL])} rel="noopener">{t.changelogAll}</a>
				</div>
			</details>
		{/if}
	</div>
</section>

<style>
	.download {
		padding-block: clamp(72px, 9vw, 136px);
		background: var(--bg);
		border-top: 1px solid var(--border);
	}

	.text {
		max-width: none;
		margin-top: 18px;
	}

	.text a {
		margin-left: 10px;
	}

	/* Rests on the cards, to close the page the way it opened. */
	.cloud {
		position: absolute;
		right: 44px;
		bottom: calc(100% - 18px);
		width: 200px;
	}

	.editions {
		position: relative;
		display: grid;
		gap: 16px;
		margin-top: 40px;
	}

	/* What it is on the left, how to get it on the right. */
	.play,
	.apk {
		display: grid;
		grid-template-columns: minmax(0, 4fr) minmax(0, 5fr);
		gap: 28px clamp(40px, 7vw, 104px);
		padding: clamp(24px, 3vw, 36px);
		border-radius: 24px;
		background: var(--raised);
	}

	.play {
		align-items: center;
	}

	.play .button {
		justify-self: end;
	}

	h3 {
		font-size: 1.375rem;
	}

	.about {
		margin-top: 8px;
		color: var(--text-muted);
		line-height: 1.6;
		text-wrap: pretty;
	}

	.both {
		margin-top: 16px;
		color: var(--text-muted);
		font-size: 0.9375rem;
	}

	ul {
		display: grid;
		gap: 22px;
		list-style: none;
	}

	li {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}

	h4 {
		display: flex;
		flex-wrap: wrap;
		column-gap: 8px;
		font-size: 1.125rem;
		line-height: 1.4;
	}

	h4 span {
		white-space: nowrap;
		color: var(--text-muted);
		font-size: 1rem;
		font-weight: 500;
	}

	li p {
		color: var(--text-muted);
		font-size: 1rem;
		line-height: 1.45;
	}

	li .button {
		flex-shrink: 0;
		min-height: 48px;
		padding-inline: 18px;
	}

	.status {
		color: var(--text-muted);
	}

	details {
		margin-top: 28px;
	}

	summary {
		display: inline-flex;
		align-items: center;
		padding-block: 8px;
		font-size: 1.0625rem;
		font-weight: 600;
		cursor: pointer;
	}

	summary :global(svg) {
		margin-right: 8px;
		transition: rotate 0.2s var(--ease);
	}

	details[open] summary :global(svg) {
		rotate: 180deg;
	}

	summary span {
		margin-left: 10px;
		color: var(--text-muted);
		font-weight: 500;
	}

	.changes {
		scroll-margin-top: 150px;
		display: grid;
		grid-template-columns: minmax(0, 1fr);
		justify-items: start;
		gap: 20px;
		max-width: 52rem;
		padding-top: 12px;
	}

	@media (max-width: 860px) {
		.cloud {
			display: none;
		}

		.play,
		.apk {
			grid-template-columns: minmax(0, 1fr);
		}

		.play .button {
			justify-self: start;
		}

		.text a {
			display: table;
			margin: 12px 0 0;
		}
	}
</style>
