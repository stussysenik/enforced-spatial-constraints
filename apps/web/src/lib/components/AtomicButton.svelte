<script lang="ts">
	let {
		label,
		scalar = 1,
		onclick
	}: {
		label: string;
		scalar?: number;
		onclick?: (e: MouseEvent) => void;
	} = $props();

	const UNIT_SIZE = 9;
	const pad = $derived(UNIT_SIZE * scalar);
	const padH = $derived(2 * UNIT_SIZE * scalar);
	const fontSize = $derived(UNIT_SIZE * scalar * 1.2);
</script>

<button style="padding: {pad}px {padH}px; font-size: {fontSize}px;" {onclick}>
	{label}
</button>

<style>
	button {
		font-family: inherit;
		cursor: pointer;
		background: var(--color-panel, #fff);
		border: 1px solid var(--color-border, rgba(0, 0, 0, 0.08));
		color: var(--color-accent, #000);
		letter-spacing: 0.06em;
		line-height: 1;
		transition: all 0.15s ease;
	}

	button:hover {
		background: #f0f0f0;
	}
</style>
