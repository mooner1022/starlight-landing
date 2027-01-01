<script lang="ts">
	import type { Snippet } from 'svelte';
	import ai from '#lib/assets/landing/ai.png?enhanced';
	import aiPhone from '#lib/assets/landing/ai-phone.png?enhanced';
	import debugroom from '#lib/assets/landing/debugroom.png?enhanced';
	import debugroomPhone from '#lib/assets/landing/debugroom-phone.png?enhanced';
	import projects from '#lib/assets/landing/projects.png?enhanced';
	import projectsPhone from '#lib/assets/landing/projects-phone.png?enhanced';
	import { getMessages } from '#lib/i18n.ts';
	import Device from '#lib/landing/Device.svelte';

	const t = $derived(getMessages().features);

	// Two of the projects on the screen beside them, to try the switches on.
	const bots = $state([
		{ name: '하늘섬', on: true },
		{ name: 'webserver-test', on: false }
	]);
</script>

<!-- One thing at a time: a few words, a small example and the screen they are about. -->
{#snippet feature(
	words: { title: string[]; body: string[]; alt: string },
	screen: typeof ai,
	phone: typeof ai,
	example: Snippet
)}
	<div class="feature">
		<div class="container row">
			<div>
				<h2 class="lines">{#each words.title as line (line)}<span>{line}</span>{' '}{/each}</h2>
				<p class="text lines">{#each words.body as line (line)}<span>{line}</span>{' '}{/each}</p>
				<div class="example">{@render example()}</div>
			</div>
			<div class="shot"><Device src={screen} {phone} alt={words.alt} bare /></div>
		</div>
	</div>
{/snippet}

{#snippet requests()}
	<p class="label">{t.ai.label}</p>
	<ul class="requests">
		{#each t.ai.requests as request (request)}<li>{request}</li>{/each}
	</ul>
{/snippet}

{#snippet conditions()}
	<p class="label">{t.test.label}</p>
	<dl>
		{#each t.test.conditions as condition (condition.name)}
			<div>
				<dt>{condition.name}</dt>
				<dd>{condition.value}</dd>
			</div>
		{/each}
	</dl>
{/snippet}

{#snippet switches()}
	<p class="label">{t.manage.label}</p>
	<div class="switches">
		{#each bots as bot (bot.name)}
			<button type="button" role="switch" aria-checked={bot.on} onclick={() => (bot.on = !bot.on)}>
				<span class="name">{bot.name}</span>
				<span class="state">{bot.on ? t.manage.on : t.manage.off}</span>
				<span class="track"></span>
			</button>
		{/each}
	</div>
{/snippet}

<section id="features">
	{@render feature(t.ai, ai, aiPhone, requests)}
	{@render feature(t.test, debugroom, debugroomPhone, conditions)}
	{@render feature(t.manage, projects, projectsPhone, switches)}
</section>

<style>
	.feature {
		padding-block: 112px;
	}

	.feature:nth-child(odd) {
		background: var(--raised);
	}

	.row {
		display: grid;
		grid-template-columns: minmax(0, 1fr) minmax(0, 620px);
		align-items: center;
		gap: clamp(40px, 6vw, 88px);
	}

	.feature:nth-child(even) .row {
		grid-template-columns: minmax(0, 620px) minmax(0, 1fr);
	}

	.feature:nth-child(even) .shot {
		order: -1;
	}

	.text {
		margin-top: 16px;
	}

	.example {
		max-width: 340px;
		margin-top: 36px;
	}

	.label {
		margin-bottom: 12px;
		color: var(--text-muted);
		font-size: 0.9375rem;
	}

	.requests {
		display: grid;
		justify-items: start;
		gap: 8px;
		list-style: none;
	}

	/* The shape and color of a sent message, as in the hero. */
	.requests li {
		padding: 10px 16px;
		border-radius: 5px 18px 18px 18px;
		background: #dfc199;
		color: #2b2318;
		font-weight: 600;
		line-height: 1.45;
	}

	dl > div {
		display: flex;
		justify-content: space-between;
		gap: 24px;
		padding-block: 11px;
		border-top: 1px solid var(--border);
	}

	dl > div:last-child {
		border-bottom: 1px solid var(--border);
	}

	dt {
		color: var(--text-muted);
	}

	dd {
		margin: 0;
		font-weight: 600;
	}

	.switches {
		display: grid;
		gap: 8px;
	}

	button {
		display: flex;
		align-items: center;
		gap: 10px;
		width: 100%;
		min-height: 56px;
		padding: 0 16px;
		border: 1px solid var(--border);
		border-radius: 16px;
		background: none;
		color: var(--text);
		font: inherit;
		text-align: left;
		cursor: pointer;
		transition: border-color 0.2s;
	}

	button:hover {
		border-color: var(--border-strong);
	}

	.name {
		font-weight: 600;
	}

	.state {
		margin-left: auto;
		color: var(--text-muted);
		font-size: 0.9375rem;
	}

	.track {
		flex-shrink: 0;
		width: 44px;
		height: 26px;
		padding: 3px;
		border-radius: 999px;
		background: var(--switch-off);
		transition: background-color 0.2s;
	}

	.track::before {
		content: '';
		display: block;
		width: 20px;
		height: 20px;
		border-radius: 50%;
		background: #fff;
		transition: translate 0.2s var(--ease);
	}

	[aria-checked='true'] .track {
		background: #c9a26a;
	}

	[aria-checked='true'] .track::before {
		translate: 18px;
	}

	@media (max-width: 860px) {
		.feature {
			padding-block: 72px;
		}

		.row,
		.feature:nth-child(even) .row {
			grid-template-columns: minmax(0, 620px);
			justify-content: center;
			gap: 32px;
		}

		.feature:nth-child(even) .shot {
			order: 0;
		}

		.example {
			margin-top: 28px;
		}
	}

	/* As wide as the picture under it. */
	@media (max-width: 520px) {
		.example {
			max-width: none;
		}
	}
</style>
