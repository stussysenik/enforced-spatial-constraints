<script lang="ts">
	import { getContext } from 'svelte';
	import type { Readable } from 'svelte/store';
	import type { SnapshotFrom } from 'xstate';
	import type { editorMachine, EditorEvent } from '$lib/editor.machine';
	import Block from './Block.svelte';

	let { scalar }: { scalar: number } = $props();

	const { snapshot, send } = getContext<{
		snapshot: Readable<SnapshotFrom<typeof editorMachine>>;
		send: (event: EditorEvent) => void;
	}>('editor');

	const UNIT_SIZE = 9;

	let canvasEl = $state<HTMLDivElement | null>(null);

	// Drag tracking (local, outside machine)
	let dragId = $state<string | null>(null);
	let dragStartMouse = $state({ x: 0, y: 0 });
	let dragStartBlock = $state({ x: 0, y: 0 });

	function unitPx() {
		return UNIT_SIZE * scalar;
	}

	function handleCanvasClick(e: MouseEvent) {
		if (e.target !== canvasEl && !(e.target as HTMLElement).classList.contains('grid-overlay'))
			return;
		if (!canvasEl) return;
		const rect = canvasEl.getBoundingClientRect();
		const gx = Math.floor((e.clientX - rect.left) / unitPx());
		const gy = Math.floor((e.clientY - rect.top) / unitPx());
		send({ type: 'ADD_BLOCK', x: gx, y: gy });
	}

	function handleBlockDragStart(id: string, blockX: number, blockY: number, e: MouseEvent) {
		dragId = id;
		dragStartMouse = { x: e.clientX, y: e.clientY };
		dragStartBlock = { x: blockX, y: blockY };
		send({ type: 'START_DRAG', id });
	}

	function handleMouseMove(e: MouseEvent) {
		if (!dragId) return;
		const up = unitPx();
		const dx = (e.clientX - dragStartMouse.x) / up;
		const dy = (e.clientY - dragStartMouse.y) / up;
		send({
			type: 'UPDATE_BLOCK',
			id: dragId,
			updates: {
				x: Math.max(0, dragStartBlock.x + dx),
				y: Math.max(0, dragStartBlock.y + dy)
			}
		});
	}

	function handleMouseUp() {
		if (dragId) {
			send({ type: 'STOP_DRAG' });
			dragId = null;
		}
	}

	function handleBlockSelect(id: string, e: MouseEvent) {
		e.stopPropagation();
		send({ type: 'SELECT', id });
	}
</script>

<svelte:window onmousemove={handleMouseMove} onmouseup={handleMouseUp} />

<!-- svelte-ignore a11y_click_events_have_key_events -->
<!-- svelte-ignore a11y_no_static_element_interactions -->
<div
	class="canvas-container"
	style="--unit-px: {unitPx()}px"
	bind:this={canvasEl}
	onclick={handleCanvasClick}
>
	<div class="grid-overlay"></div>

	{#each $snapshot.context.blocks as block (block.id)}
		<Block
			{block}
			{scalar}
			selected={$snapshot.context.selectedId === block.id}
			dragging={$snapshot.context.draggingId === block.id}
			onDragStart={(e) => handleBlockDragStart(block.id, block.x, block.y, e)}
			onSelect={(e) => handleBlockSelect(block.id, e)}
		/>
	{/each}

	{#if $snapshot.context.blocks.length === 0}
		<div class="empty-hint">CLICK TO ADD A BLOCK</div>
	{/if}
</div>

<style>
	.canvas-container {
		position: relative;
		flex: 1;
		overflow: hidden;
		background: #fff;
		cursor: crosshair;
	}

	.grid-overlay {
		position: absolute;
		inset: 0;
		pointer-events: none;
		background-image:
			linear-gradient(to right, #f0f0f0 1px, transparent 1px),
			linear-gradient(to bottom, #f0f0f0 1px, transparent 1px);
		background-size: var(--unit-px) var(--unit-px);
	}

	.empty-hint {
		position: absolute;
		inset: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		font-size: 10px;
		letter-spacing: 0.15em;
		color: #d0d0d0;
		pointer-events: none;
		user-select: none;
	}
</style>
