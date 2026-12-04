<script lang="ts">
	import { HubertState } from './state.svelte';
	const points = [0, 1, 2, 3, 4, 5];

	// TODO: add download
	function download() {
		const a = document.createElement('a');
		a.href = 'data:text/plain;charset=utf-8,1234';
		a.download = 'abcd.txt';
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
	}

	function addvotes(score: number) {
		HubertState.vote += score;
	}

</script>

<div class="counter">
	{#each points as point}
		<button onclick={() => addvotes(point)} aria-label="download"> {point} </button>
	{/each}
</div>

<style>
	.counter {
		display: flex;
		flex-direction: column;
		border-top: 1px solid rgba(0, 0, 0, 0.1);
		border-bottom: 1px solid rgba(0, 0, 0, 0.1);
		margin: 1rem 0;
		gap: 10px;
	}

	.counter button {
		width: 10em;
		padding: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		border: 0.2;
		background-color: transparent;
		touch-action: manipulation;
		font-size: 2rem;
		cursor: pointer;
	}

	.counter button:hover {
		background-color: var(--color-bg-1);
	}
</style>
