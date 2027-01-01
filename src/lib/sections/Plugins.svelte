<script lang="ts">
	import discord from '#lib/assets/landing/plugins/discord.png?enhanced';
	import ide from '#lib/assets/landing/plugins/ide.png?enhanced';
	import mcp from '#lib/assets/landing/plugins/mcp.png?enhanced';
	import webserver from '#lib/assets/landing/plugins/webserver.png?enhanced';
	import { getLocale, getMessages } from '#lib/i18n.ts';
	import { docsHref } from '#lib/paths.ts';

	const locale = $derived(getLocale());
	const t = $derived(getMessages().plugins);
	const icons = { discord, ide, mcp, webserver };
</script>

<section id="plugins" class="band plugins">
	<div class="container">
		<h2>{t.title}</h2>
		<ul>
			{#each t.items as item (item.id)}
				<li>
					<enhanced:img src={icons[item.id]} alt="" sizes="56px" loading="lazy" />
					<div>
						<h3>{item.name}</h3>
						<p>{item.body}</p>
					</div>
				</li>
			{/each}
		</ul>
		<div class="more">
			<p class="text">{t.note}</p>
			<div class="links">
				<a class="text-link" href="https://github.com/mooner1022/starlight-plugins" rel="noopener">{t.store}</a>
				<a class="text-link" href={docsHref(locale, 'plugins')}>{t.docs}</a>
			</div>
		</div>
	</div>
</section>

<style>
	.plugins {
		background: var(--raised);
	}

	ul {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 32px 40px;
		margin-top: 40px;
		list-style: none;
	}

	li {
		display: flex;
		align-items: center;
		gap: 18px;
	}

	li :global(picture) {
		flex-shrink: 0;
	}

	li :global(img) {
		display: block;
		width: 56px;
		height: 56px;
		border-radius: 24%;
	}

	h3 {
		font-size: 1.125rem;
	}

	li p {
		margin-top: 2px;
		color: var(--text-muted);
		line-height: 1.5;
	}

	.more {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 16px 40px;
		margin-top: 48px;
	}

	.more .text {
		max-width: none;
		font-size: 1rem;
	}

	.links {
		display: flex;
		flex-wrap: wrap;
		gap: 16px 28px;
	}

	@media (max-width: 700px) {
		ul {
			grid-template-columns: 1fr;
			gap: 24px;
			margin-top: 32px;
		}
	}
</style>
