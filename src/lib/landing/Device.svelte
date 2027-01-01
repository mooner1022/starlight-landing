<script lang="ts">
	import type { Picture } from '@sveltejs/enhanced-img';
	import type { Snippet } from 'svelte';

	let {
		src,
		phone,
		alt,
		eager = false,
		bare = false,
		children
	}: {
		src: Picture;
		/** The same screen in the width of a phone, where the whole of it would be too small to read. */
		phone: Picture;
		alt: string;
		eager?: boolean;
		/** No frame on phones, for a picture that shows only a part of the screen. */
		bare?: boolean;
		children?: Snippet;
	} = $props();
</script>

{#snippet sources(picture: Picture, media?: string)}
	{#each Object.entries(picture.sources) as [format, srcset] (format)}
		<source {srcset} {media} type="image/{format}" width={picture.img.w} height={picture.img.h} />
	{/each}
{/snippet}

<!-- An unfolded phone: the screenshots were taken on one. -->
<div class="device" class:bare>
	<picture>
		{@render sources(phone, '(max-width: 520px)')}
		{@render sources(src)}
		<img
			src={src.img.src}
			width={src.img.w}
			height={src.img.h}
			{alt}
			loading={eager ? 'eager' : 'lazy'}
			fetchpriority={eager ? 'high' : 'auto'}
		/>
	</picture>
	{@render children?.()}
</div>

<style>
	.device {
		position: relative;
		padding: 9px;
		border-radius: 34px;
		background: #0c0d0f;
		box-shadow:
			0 0 0 1.5px #3a3c41,
			0 40px 70px -30px rgb(10 13 20 / 0.45);
	}

	picture {
		display: block;
	}

	/* The color stands in for the picture until it has loaded. */
	img {
		display: block;
		width: 100%;
		height: auto;
		border-radius: 26px;
		background: #2b2c30;
	}

	@media (max-width: 520px) {
		.bare {
			padding: 0;
			border-radius: 24px;
			background: none;
			box-shadow: 0 0 0 1px var(--border);
		}

		.bare img {
			border-radius: 24px;
			background: var(--border);
		}
	}
</style>
