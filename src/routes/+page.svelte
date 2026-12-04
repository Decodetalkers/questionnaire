<script lang="ts">
	import Counter from './Counter.svelte';
	import { random_result, get_wav } from './state.svelte';
	import { onMount } from 'svelte';
	function gain_result(): string {
		let source = 'model_2d/surprise/w1.0/sample_1.wav';
		const result = random_result();
		if (result) {
			source = get_wav(result, 'w1.0');
		}
		return source;
	}
	let source = $state('');
	onMount(() => {
		source = gain_result();
	});
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" content="Svelte demo app" />
</svelte:head>

<section>
	<h1>
		{source}
	</h1>
	{#if source}
		<audio controls> <source src={source} type="audio/wav" /> </audio>
	{/if}

	<Counter />
</section>

<style>
	section {
		display: flex;
		flex-direction: column;
		justify-content: start;
		align-items: center;
		flex: 0.6;
	}

	h1 {
		width: 100%;
	}
</style>
