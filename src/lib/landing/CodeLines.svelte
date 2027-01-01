<script lang="ts">
	import { highlight } from './highlight.ts';

	let { code }: { code: string } = $props();

	const lines = $derived(highlight(code));
</script>

<!-- No whitespace between the tags: the lines sit in a <pre>. -->
<pre><code
		>{#each lines as line, i (i)}<span class="line"
				>{#each line as token, j (j)}<span class={token.kind}>{token.text}</span>{/each}{'\n'}</span
			>{/each}</code
	></pre>

<style>
	pre {
		margin: 0;
		color: #d3d5d9;
		font-family: var(--font-mono);
		font-size: inherit;
		line-height: inherit;
		tab-size: 4;
		font-variant-ligatures: none;
	}

	code {
		font: inherit;
	}

	.line {
		display: block;
		min-height: 1lh;
		/* Hangul has no glyphs in the mono font and brings a taller fallback, which must not push lines apart. */
		height: 1lh;
	}

	/* The colors of the StarLight editor. */
	.comment {
		color: #8d9098;
	}
	.string {
		color: #9fce9a;
	}
	.number {
		color: #f99157;
	}
	.keyword {
		color: #cf9fce;
	}
	.function {
		color: #7aa9da;
	}
	.operator {
		color: #66bcbc;
	}
</style>
