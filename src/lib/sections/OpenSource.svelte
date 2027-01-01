<script lang="ts">
	import Icon from '#lib/components/Icon.svelte';
	import { getMessages } from '#lib/i18n.ts';

	const t = $derived(getMessages().openSource);
</script>

<section id="open-source" class="open-source">
	<div class="container row">
		<div>
			<h2 class="small">{t.title}</h2>
			<p class="text">{t.body}</p>
		</div>
		<a class="button ghost" href="https://github.com/mooner1022/StarLight" rel="noopener">
			<Icon name="github" size={20} />
			{t.github}
		</a>
	</div>
</section>

<style>
	.open-source {
		padding-block: clamp(56px, 6vw, 80px);
	}

	.row {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 28px 48px;
	}

	.small {
		font-size: 1.5rem;
	}

	.text {
		margin-top: 8px;
	}
</style>
