<script lang="ts">
	import type { Block } from '$lib/editor.machine';

	let {
		block,
		scalar,
		selected,
		dragging,
		onDragStart,
		onSelect
	}: {
		block: Block;
		scalar: number;
		selected: boolean;
		dragging: boolean;
		onDragStart: (e: MouseEvent) => void;
		onSelect: (e: MouseEvent) => void;
	} = $props();

	const UNIT_SIZE = 9;

	const style = $derived(() => {
		const up = UNIT_SIZE * scalar;
		return `
			left: ${block.x * up}px;
			top: ${block.y * up}px;
			width: ${block.w * up}px;
			height: ${block.h * up}px;
		`;
	});

	function handleMouseDown(e: MouseEvent) {
		e.preventDefault();
		onSelect(e);
		onDragStart(e);
	}
</script>

<div
	class="block"
	class:selected
	class:dragging
	style={style()}
	onmousedown={handleMouseDown}
	role="button"
	tabindex="0"
>
	<div class="block-label">
		{block.w}×{block.h}
		{#if block.weight > 1}
			<span class="weight-badge">W{block.weight}</span>
		{/if}
	</div>
</div>

<style>
	.block {
		position: absolute;
		box-sizing: border-box;
		background: rgba(255, 255, 255, 0.9);
		border: 1px solid rgba(0, 0, 0, 0.12);
		cursor: grab;
		user-select: none;
		transition:
			border-color 0.1s ease,
			box-shadow 0.1s ease;
		display: flex;
		align-items: flex-end;
		justify-content: flex-end;
		padding: 4px 6px;
	}

	.block:hover {
		border-color: rgba(0, 0, 0, 0.3);
	}

	.block.selected {
		border: 1.5px solid #000;
		box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.08);
		z-index: 10;
	}

	.block.dragging {
		cursor: grabbing;
		opacity: 0.85;
		z-index: 100;
		box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
	}

	.block-label {
		font-size: 8px;
		letter-spacing: 0.05em;
		color: rgba(0, 0, 0, 0.25);
		display: flex;
		gap: 4px;
		align-items: center;
		pointer-events: none;
	}

	.weight-badge {
		background: rgba(0, 0, 0, 0.08);
		padding: 1px 3px;
		border-radius: 2px;
		font-size: 7px;
	}
</style>
