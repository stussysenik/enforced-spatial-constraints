<script lang="ts">
	import { getContext } from 'svelte';
	import type { Readable } from 'svelte/store';
	import type { SnapshotFrom } from 'xstate';
	import type { editorMachine, EditorEvent } from '$lib/editor.machine';
	import { COMPOSITIONS } from '$lib/compositions';

	const { snapshot, send } = getContext<{
		snapshot: Readable<SnapshotFrom<typeof editorMachine>>;
		send: (event: EditorEvent) => void;
	}>('editor');

	function addBlock() {
		send({ type: 'ADD_BLOCK', x: 36, y: 36 });
	}

	function addComposition(key: string) {
		const composition = COMPOSITIONS[key];
		if (!composition) return;
		send({ type: 'ADD_COMPOSITION', x: 0, y: 0, composition });
	}

	function clearCanvas() {
		send({ type: 'CLEAR_CANVAS' });
	}
</script>

<div class="sidebar">
	<section>
		<div class="section-label">ATOMIC</div>
		<button class="action-btn primary" onclick={addBlock}>
			<span class="btn-icon">+</span> NEW BLOCK
		</button>
	</section>

	<section>
		<div class="section-label">COMPOSITIONS</div>
		{#each Object.entries(COMPOSITIONS) as [key, comp] (key)}
			<button class="comp-btn" onclick={() => addComposition(key)}>
				<div class="comp-preview">
					{#if key === 'HEADER'}
						<div class="prev-bar"></div>
					{:else if key === 'HERO'}
						<div class="prev-hero">
							<div class="prev-text"></div>
							<div class="prev-cta"></div>
						</div>
					{:else if key === 'CARDS'}
						<div class="prev-cards">
							<div></div>
							<div></div>
							<div></div>
						</div>
					{:else if key === 'SIDEBAR_LAYOUT'}
						<div class="prev-dash">
							<div class="prev-side"></div>
							<div class="prev-main"></div>
						</div>
					{/if}
				</div>
				<span class="comp-name">{comp.name}</span>
			</button>
		{/each}
	</section>

	<section class="bottom">
		<div class="block-count">{$snapshot.context.blocks.length} BLOCKS</div>
		<button class="action-btn danger" onclick={clearCanvas}>CLEAR BUFFER</button>
	</section>
</div>

<style>
	.sidebar {
		flex-shrink: 0;
		width: 180px;
		border-right: 1px solid var(--color-border);
		background: var(--color-panel);
		display: flex;
		flex-direction: column;
		gap: 0;
		overflow-y: auto;
	}

	section {
		padding: 12px;
		border-bottom: 1px solid var(--color-border);
	}

	section.bottom {
		margin-top: auto;
		border-bottom: none;
		border-top: 1px solid var(--color-border);
	}

	.section-label {
		font-size: 9px;
		font-weight: 700;
		letter-spacing: 0.12em;
		color: #999;
		margin-bottom: 8px;
	}

	.action-btn {
		font-family: inherit;
		width: 100%;
		font-size: 10px;
		letter-spacing: 0.06em;
		padding: 8px 10px;
		border: 1px solid var(--color-border);
		background: #fff;
		cursor: pointer;
		display: flex;
		align-items: center;
		gap: 6px;
		transition: all 0.12s ease;
	}

	.action-btn.primary:hover {
		background: #000;
		color: #fff;
		border-color: #000;
	}

	.action-btn.danger {
		color: #999;
	}

	.action-btn.danger:hover {
		background: #fee;
		color: #c00;
		border-color: #f8c;
	}

	.btn-icon {
		font-size: 14px;
		line-height: 1;
	}

	.comp-btn {
		font-family: inherit;
		width: 100%;
		background: #fff;
		border: 1px solid var(--color-border);
		cursor: pointer;
		padding: 8px;
		margin-bottom: 6px;
		text-align: left;
		transition: all 0.12s ease;
		display: flex;
		flex-direction: column;
		gap: 6px;
	}

	.comp-btn:last-child {
		margin-bottom: 0;
	}

	.comp-btn:hover {
		border-color: #000;
	}

	.comp-preview {
		width: 100%;
		height: 32px;
		background: #f8f8f8;
		border: 1px solid #eee;
		display: flex;
		align-items: center;
		justify-content: center;
		overflow: hidden;
		padding: 4px;
		box-sizing: border-box;
	}

	.prev-bar {
		width: 100%;
		height: 6px;
		background: #ddd;
	}

	.prev-hero {
		width: 100%;
		display: flex;
		flex-direction: column;
		gap: 3px;
	}

	.prev-text {
		width: 60%;
		height: 4px;
		background: #ddd;
	}

	.prev-cta {
		width: 25%;
		height: 6px;
		background: #bbb;
	}

	.prev-cards {
		display: flex;
		gap: 2px;
		width: 100%;
	}

	.prev-cards div {
		flex: 1;
		height: 20px;
		background: #ddd;
	}

	.prev-dash {
		display: flex;
		gap: 2px;
		width: 100%;
		height: 100%;
	}

	.prev-side {
		width: 20%;
		background: #ddd;
	}

	.prev-main {
		flex: 1;
		background: #eee;
	}

	.comp-name {
		font-size: 9px;
		letter-spacing: 0.06em;
		color: #555;
	}

	.block-count {
		font-size: 9px;
		letter-spacing: 0.08em;
		color: #bbb;
		margin-bottom: 8px;
		text-align: center;
	}
</style>
