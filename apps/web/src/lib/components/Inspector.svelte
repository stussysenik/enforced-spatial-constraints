<script lang="ts">
	import { getContext } from 'svelte';
	import type { Block, EditorEvent } from '$lib/editor.machine';

	let { block }: { block: Block } = $props();

	const { send } = getContext<{ send: (event: EditorEvent) => void }>('editor');

	function updateWeight(e: Event) {
		const value = Number((e.target as HTMLInputElement).value);
		send({ type: 'UPDATE_BLOCK', id: block.id, updates: { weight: value } });
	}

	function updateW(e: Event) {
		const value = Number((e.target as HTMLInputElement).value);
		send({ type: 'UPDATE_BLOCK', id: block.id, updates: { w: value } });
	}

	function updateH(e: Event) {
		const value = Number((e.target as HTMLInputElement).value);
		send({ type: 'UPDATE_BLOCK', id: block.id, updates: { h: value } });
	}

	function deleteBlock() {
		send({ type: 'DELETE_BLOCK', id: block.id });
	}
</script>

<div class="inspector">
	<div class="section-label">INSPECTOR</div>

	<div class="field">
		<div class="field-label">POSITION</div>
		<div class="field-value">{Math.round(block.x)}, {Math.round(block.y)}</div>
	</div>

	<div class="field">
		<div class="field-label">SIZE</div>
		<div class="field-value">{block.w} × {block.h}</div>
	</div>

	<div class="separator"></div>

	<div class="field-group">
		<div class="field-label">WIDTH ({block.w}u)</div>
		<input type="range" min="1" max="48" value={block.w} oninput={updateW} />
	</div>

	<div class="field-group">
		<div class="field-label">HEIGHT ({block.h}u)</div>
		<input type="range" min="1" max="32" value={block.h} oninput={updateH} />
	</div>

	<div class="separator"></div>

	<div class="field-group">
		<div class="field-label">SPATIAL WEIGHT ({block.weight})</div>
		<input type="range" min="1" max="10" step="1" value={block.weight} oninput={updateWeight} />
		<div class="field-hint">Higher weight = more push force</div>
	</div>

	<div class="separator"></div>

	<button class="delete-btn" onclick={deleteBlock}>DELETE BLOCK</button>
</div>

<style>
	.inspector {
		padding: 12px;
	}

	.section-label {
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: #999;
		margin-bottom: 12px;
	}

	.field {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 6px;
	}

	.field-label {
		font-size: 9px;
		letter-spacing: 0.06em;
		color: #999;
	}

	.field-value {
		font-size: 9px;
		color: #333;
		font-variant-numeric: tabular-nums;
	}

	.field-group {
		margin-bottom: 10px;
	}

	.field-group .field-label {
		margin-bottom: 4px;
	}

	.field-group input[type='range'] {
		width: 100%;
		accent-color: #000;
		cursor: pointer;
	}

	.field-hint {
		font-size: 8px;
		color: #bbb;
		margin-top: 2px;
		letter-spacing: 0.04em;
	}

	.separator {
		height: 1px;
		background: var(--color-border);
		margin: 10px 0;
	}

	.delete-btn {
		font-family: inherit;
		width: 100%;
		font-size: 9px;
		letter-spacing: 0.06em;
		padding: 7px;
		background: transparent;
		border: 1px solid #f0c0c0;
		color: #c00;
		cursor: pointer;
		transition: all 0.12s ease;
	}

	.delete-btn:hover {
		background: #fee;
	}
</style>
