<script lang="ts">
	import { useMachine } from '@xstate/svelte';
	import { setContext } from 'svelte';
	import { editorMachine } from '$lib/editor.machine';
	import Canvas from '$lib/components/Canvas.svelte';
	import Sidebar from '$lib/components/Sidebar.svelte';
	import Inspector from '$lib/components/Inspector.svelte';

	let scalar = $state(4);
	const { snapshot, send } = useMachine(editorMachine);
	setContext('editor', { snapshot, send });

	const selectedBlock = $derived(
		$snapshot.context.selectedId
			? ($snapshot.context.blocks.find((b) => b.id === $snapshot.context.selectedId) ?? null)
			: null
	);
</script>

<div class="app">
	<header>
		<span class="logo">ATOMIC_SYSTEM</span>
		<div class="controls">
			<label class="scale-label">
				<span>SCALE {scalar}×</span>
				<input type="range" min="1" max="8" bind:value={scalar} />
			</label>
			<button
				class="ctrl-btn"
				class:active={$snapshot.context.autoRelax}
				onclick={() => send({ type: 'TOGGLE_RELAX' })}
			>
				{$snapshot.context.autoRelax ? '⬡ AUTO' : '◯ BYPASS'}
			</button>
			<button class="ctrl-btn" onclick={() => send({ type: 'RELAX' })}>RELAX</button>
		</div>
	</header>

	<div class="body">
		<Sidebar {scalar} />
		<Canvas {scalar} />
		<div class="inspector-panel">
			{#if selectedBlock}
				<Inspector block={selectedBlock} />
			{:else}
				<div class="inspector-empty">
					<span>SELECT A BLOCK</span>
				</div>
			{/if}
		</div>
	</div>
</div>

<style>
	.app {
		display: flex;
		flex-direction: column;
		height: 100vh;
		overflow: hidden;
		background: var(--color-bg);
	}

	header {
		flex-shrink: 0;
		height: 44px;
		display: flex;
		align-items: center;
		justify-content: space-between;
		padding: 0 16px;
		border-bottom: 1px solid var(--color-border);
		background: var(--color-panel);
		z-index: 20;
	}

	.logo {
		font-size: 11px;
		font-weight: 700;
		letter-spacing: 0.1em;
		color: var(--color-accent);
	}

	.controls {
		display: flex;
		align-items: center;
		gap: 8px;
	}

	.scale-label {
		display: flex;
		align-items: center;
		gap: 8px;
		font-size: 10px;
		color: #666;
		letter-spacing: 0.06em;
	}

	.scale-label input {
		width: 80px;
		accent-color: #000;
		cursor: pointer;
	}

	.ctrl-btn {
		font-family: inherit;
		font-size: 10px;
		letter-spacing: 0.06em;
		padding: 4px 10px;
		background: transparent;
		border: 1px solid var(--color-border);
		color: #666;
		cursor: pointer;
		transition: all 0.15s ease;
	}

	.ctrl-btn:hover {
		background: #f0f0f0;
		color: #000;
	}

	.ctrl-btn.active {
		background: #000;
		color: #fff;
		border-color: #000;
	}

	.body {
		flex: 1;
		display: flex;
		overflow: hidden;
	}

	.inspector-panel {
		flex-shrink: 0;
		width: 200px;
		border-left: 1px solid var(--color-border);
		background: var(--color-panel);
		overflow-y: auto;
	}

	.inspector-empty {
		display: flex;
		align-items: center;
		justify-content: center;
		height: 100%;
		font-size: 9px;
		letter-spacing: 0.1em;
		color: #bbb;
	}
</style>
