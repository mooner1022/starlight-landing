<script lang="ts">
	import { getLocale, getMessages } from '#lib/i18n.ts';
	import CodeLines from '#lib/landing/CodeLines.svelte';
	import { docsHref } from '#lib/paths.ts';

	const locale = $derived(getLocale());
	const t = $derived(getMessages().code);
	let selected = $state(1);
</script>

<section id="code" class="band">
	<div class="container row">
		<div>
			<h2>{t.title}</h2>
			<p class="text">{t.body}</p>
			<div class="engine">
				<h3>{t.engine.title}</h3>
				<p>{t.engine.body}</p>
				<p class="measured">{t.engine.measured}</p>
				<a class="text-link" href={docsHref(locale, 'neonjs')}>{t.engine.docs}</a>
			</div>
		</div>
		<div class="example">
			<div class="styles">
				{#each t.styles as style, i (i)}
					<button type="button" aria-pressed={selected === i} onclick={() => (selected = i)}>{style.name}</button>
				{/each}
			</div>
			<!-- All three share one grid cell, so switching never moves the page. -->
			<div class="codes">
				{#each t.styles as style, i (i)}
					<div class="sample" class:shown={selected === i}>
						<CodeLines code={style.code} />
					</div>
				{/each}
			</div>
		</div>
	</div>
</section>

<style>
	.row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 620px);
		align-items: center;
		gap: 40px clamp(40px, 6vw, 88px);
	}

	.text {
		margin-top: 16px;
	}

	.engine {
		margin-top: 36px;
		color: var(--text-muted);
		line-height: 1.6;
	}

	h3 {
		color: var(--text);
		font-size: 1.125rem;
	}

	.engine p {
		margin-top: 6px;
		text-wrap: pretty;
	}

	.engine .measured {
		margin-bottom: 14px;
		font-size: 0.875rem;
	}

	.example {
		min-width: 0;
		padding: 24px 28px 30px;
		border-radius: 24px;
		background: var(--slab);
		color: #eceded;
		color-scheme: dark;
	}

	.styles {
		display: flex;
		flex-wrap: wrap;
		gap: 6px;
		margin-inline: -8px;
	}

	button {
		min-height: 44px;
		padding: 0 14px;
		border: 0;
		border-radius: 12px;
		background: none;
		color: #a3a6ae;
		font: inherit;
		font-size: 0.9375rem;
		font-weight: 600;
		cursor: pointer;
		transition:
			background-color 0.2s,
			color 0.2s;
	}

	button:hover {
		color: #eceded;
	}

	button[aria-pressed='true'] {
		background: rgb(255 255 255 / 0.13);
		color: #fff;
	}

	.codes {
		display: grid;
		margin-top: 20px;
		font-size: 1rem;
		line-height: 1.75;
	}

	.sample {
		grid-area: 1 / 1;
		min-width: 0;
		overflow-x: auto;
		visibility: hidden;
		opacity: 0;
		transition: opacity 0.25s;
	}

	.sample.shown {
		visibility: visible;
		opacity: 1;
	}

	@media (max-width: 860px) {
		.row {
			grid-template-columns: minmax(0, 1fr);
		}
	}

	@media (max-width: 600px) {
		.example {
			padding: 18px 20px 24px;
		}

		button {
			padding-inline: 10px;
			font-size: 0.875rem;
		}

		.codes {
			font-size: clamp(0.6875rem, 3.3vw, 1rem);
		}
	}
</style>
