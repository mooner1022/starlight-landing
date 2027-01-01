<script lang="ts">
	/**
	 * A cloud of blocks, like the ones around the island the bot in the hero draws.
	 * Each string is a row of the cloud from back to front; each digit is how many blocks are stacked there.
	 */
	let { rows }: { rows: string[] } = $props();

	const W = 20;
	const H = 20;

	const shape = $derived.by(() => {
		const height = (x: number, y: number) => Number(rows[y]?.[x] ?? 0);
		const faces: { kind: 'top' | 'left' | 'right'; points: string }[] = [];
		const xs: number[] = [];
		const ys: number[] = [];

		const add = (kind: 'top' | 'left' | 'right', corners: [number, number][]) => {
			for (const [x, y] of corners) {
				xs.push(x);
				ys.push(y);
			}
			faces.push({ kind, points: corners.map((corner) => corner.join()).join(' ') });
		};

		rows.forEach((row, y) => {
			[...row].forEach((_, x) => {
				for (let z = 1; z <= height(x, y); z++) {
					const cx = (x - y) * W;
					const cy = ((x + y) * W) / 2 - z * H;
					// Only the sides no other block covers.
					if (z === height(x, y)) add('top', [[cx, cy], [cx + W, cy + W / 2], [cx, cy + W], [cx - W, cy + W / 2]]);
					if (z > height(x, y + 1)) add('left', [[cx - W, cy + W / 2], [cx, cy + W], [cx, cy + W + H], [cx - W, cy + W / 2 + H]]);
					if (z > height(x + 1, y)) add('right', [[cx + W, cy + W / 2], [cx, cy + W], [cx, cy + W + H], [cx + W, cy + W / 2 + H]]);
				}
			});
		});

		const left = Math.min(...xs);
		const top = Math.min(...ys);
		return { faces, viewBox: [left, top, Math.max(...xs) - left, Math.max(...ys) - top].join(' ') };
	});
</script>

<svg viewBox={shape.viewBox} aria-hidden="true">
	{#each shape.faces as face, i (i)}<polygon class={face.kind} points={face.points} />{/each}
</svg>

<style>
	svg {
		display: block;
		width: 100%;
		height: auto;
	}

	/* The stroke closes the hairline gaps between neighbouring faces. */
	polygon {
		stroke-width: 0.6;
		stroke-linejoin: round;
	}

	.top {
		fill: var(--cloud-top);
		stroke: var(--cloud-top);
	}

	.left {
		fill: var(--cloud-left);
		stroke: var(--cloud-left);
	}

	.right {
		fill: var(--cloud-right);
		stroke: var(--cloud-right);
	}
</style>
