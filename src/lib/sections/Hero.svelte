<script lang="ts">
	import editor from '#lib/assets/landing/editor.png?enhanced';
	import editorPhone from '#lib/assets/landing/editor-phone.png?enhanced';
	import island from '#lib/assets/landing/island.png?enhanced';
	import { getLocale, getMessages } from '#lib/i18n.ts';
	import Cloud from '#lib/landing/Cloud.svelte';
	import Device from '#lib/landing/Device.svelte';
	import { PLAY_STORE_URL, PRIMARY_CHANNEL, type Versions } from '#lib/versions.ts';

	let {
		versions,
		onChoose
	}: { versions: Versions | null; onChoose: (versions: Versions) => void } = $props();

	const locale = $derived(getLocale());
	const t = $derived(getMessages().hero);
	const primary = $derived(versions?.[PRIMARY_CHANNEL]);
</script>

<section id="home" class="hero">
	<div class="container offer">
		<h1 lang={locale}>
			{#each t.title as line (line)}<span>{line}</span>{' '}{/each}
		</h1>
		<p class="text">{t.lead}</p>
		<!-- The APK comes first: Google's rules leave features out of the Google Play build. -->
		<div class="cta">
			{#if versions && primary}
				<!-- Falls back to the channel list in the download section when JS hasn't loaded. -->
				<a
					class="button primary"
					href="#download"
					aria-haspopup="dialog"
					onclick={(event) => {
						event.preventDefault();
						onChoose(versions);
					}}
				>
					{t.apk}
				</a>
			{:else}
				<a class="button primary" href="https://github.com/mooner1022/StarLight" rel="noopener">{t.unavailable}</a>
			{/if}
			<a class="button plain" href={PLAY_STORE_URL} rel="noopener">{t.play}</a>
		</div>
		<div class="notes">
			{#if primary}
				<!-- Without the build date, which the download section shows. -->
				<a class="text-link" href="#changes">{t.latest} {primary.version.split('-')[0]}</a>
			{/if}
			<p>{t.note}</p>
		</div>
	</div>

	<div class="stage">
		<div class="cloud near"><Cloud rows={['0000000011', '0000000121', '0000001231', '0000012321', '0000123420', '0001234310', '0012343200', '0123432000', '1233210000', '1221000000', '0110000000']} /></div>
		<div class="cloud far"><Cloud rows={['0000011', '0000121', '0001231', '0012320', '0123210', '1221000', '0110000']} /></div>
		<div class="cloud low"><Cloud rows={['00000011', '00000121', '00012321', '00123420', '01233310', '12332000', '12210000', '01100000']} /></div>
		<div class="shot">
			<Device src={editor} phone={editorPhone} alt={t.editorAlt} eager>
				<!-- What the bot in the editor sends back. -->
				<div class="reply">
					<p>{t.trigger}</p>
					<div class="picture">
						<enhanced:img src={island} alt={t.replyAlt} sizes="264px" />
					</div>
				</div>
			</Device>
		</div>
	</div>
</section>

<style>
	.hero {
		padding-top: 124px;
		background: linear-gradient(180deg, var(--bg) 300px, var(--sky));
	}

	.offer {
		text-align: center;
	}

	h1 {
		font-size: clamp(2.75rem, 4.6vw, 3.5rem);
		line-height: 1.2;
	}

	.text {
		max-width: none;
		margin-top: 14px;
		text-wrap: balance;
	}

	.cta {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		gap: 10px;
		margin-top: 28px;
	}

	.cta .button {
		min-width: 216px;
	}

	.notes {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: center;
		gap: 8px 20px;
		margin-top: 18px;
		color: var(--text-muted);
		font-size: 0.9375rem;
	}

	/* The device runs out of the section, so the next one starts sooner. */
	.stage {
		position: relative;
		overflow: hidden;
		height: 660px;
		margin-top: 36px;
		padding-top: 4px;
	}

	/* Placed from the middle, so they stay by the device on any screen. */
	.cloud {
		position: absolute;
		animation: drift 11s ease-in-out infinite alternate;
	}

	.near {
		top: 290px;
		left: calc(50% - 620px);
		width: 320px;
	}

	.far {
		top: 84px;
		left: calc(50% - 640px);
		width: 130px;
		animation-duration: 15s;
		animation-direction: alternate-reverse;
	}

	.low {
		top: 474px;
		right: calc(50% - 600px);
		width: 230px;
		animation-duration: 13s;
		animation-direction: alternate-reverse;
	}

	@keyframes drift {
		to {
			transform: translateX(22px);
		}
	}

	.shot {
		position: relative;
		width: min(780px, 100% - 48px);
		margin-inline: auto;
	}

	.reply {
		position: absolute;
		top: 150px;
		right: max(-118px, 406px - 50vw);
		display: grid;
		gap: 10px;
		width: 264px;
	}

	.reply p {
		justify-self: end;
		padding: 9px 17px;
		border-radius: 19px 5px 19px 19px;
		background: #dfc199;
		box-shadow: 0 10px 24px -10px rgb(0 0 0 / 0.5);
		color: #2b2318;
		font-size: 1.0625rem;
		font-weight: 600;
		animation: arrive 0.4s var(--ease) 0.5s backwards;
	}

	.picture {
		animation: arrive 0.5s var(--ease) 1.1s backwards;
	}

	.picture :global(img) {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 20px;
		box-shadow: 0 24px 50px -16px rgb(0 0 0 / 0.6);
	}

	@keyframes arrive {
		from {
			opacity: 0;
			transform: translateY(14px);
		}
	}

	@media (prefers-reduced-motion: reduce) {
		.reply p,
		.picture,
		.cloud {
			animation: none;
		}
	}

	/* No room beside the device. */
	@media (max-width: 860px) {
		.cloud {
			display: none;
		}

		.stage {
			height: min(660px, 96vw);
		}

		.reply {
			right: -12px;
			width: min(264px, 36vw);
		}
	}

	@media (max-width: 600px) {
		.hero {
			padding-top: 92px;
		}

		h1 {
			font-size: min(2.25rem, 9.4vw);
		}

		h1:lang(en) {
			font-size: min(2.25rem, 7vw);
		}

		h1 span {
			display: block;
		}

		.cta {
			margin-top: 24px;
		}

		.cta .button {
			flex: 1 1 150px;
			min-width: 0;
			padding-inline: 8px;
			font-size: min(0.96875rem, 3.9vw);
			white-space: nowrap;
		}

		.notes {
			flex-direction: column;
			align-items: center;
		}

		.stage {
			margin-top: 28px;
		}
	}

	/* All of a folded phone, with one cloud in front of it. */
	@media (max-width: 520px) {
		.stage {
			height: auto;
			padding-bottom: 52px;
		}

		.shot {
			width: min(340px, 100% - 48px);
		}

		.reply {
			top: 42%;
			right: -12px;
			width: 176px;
		}

		.low {
			z-index: 1;
			display: block;
			top: auto;
			right: auto;
			bottom: 20px;
			left: calc(50% - 206px);
			width: 168px;
		}
	}
</style>
