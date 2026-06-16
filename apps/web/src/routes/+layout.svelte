<script>
	import 'virtual:uno.css';
	let { children } = $props();
</script>

{@render children()}

<style>
	:global(:root) {
		/* Design Engineering Variables - Light Mode */
		--ease-out: cubic-bezier(0.23, 1, 0.32, 1);
		--ease-in-out: cubic-bezier(0.77, 0, 0.175, 1);
		--spring-tight: cubic-bezier(0.4, 0, 0.2, 1);

		--color-bg: #ffffff;
		--color-panel: #fcfcfc;
		--color-border: rgba(0, 0, 0, 0.08);
		--color-accent: #000000;
	}

	:global(body) {
		margin: 0;
		padding: 0;
		font-family: 'JetBrains Mono', 'SF Mono', Menlo, monospace;
		background: var(--color-bg);
		color: var(--color-accent);
		overflow: hidden;
		-webkit-font-smoothing: antialiased;
	}
</style>
