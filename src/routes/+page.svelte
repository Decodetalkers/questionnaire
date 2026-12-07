<script lang="ts">
	import { random_result, get_wav, type Result, Documents, type Model } from './state.svelte';
	import { onMount } from 'svelte';
	function gain_result2(): Result | undefined {
		return random_result();
	}
	let selected: Model | null = $state(null);
	let result: Result | undefined = $state(undefined);
	onMount(() => {
		result = gain_result2();
	});
	function select_model(model: Model) {
		selected = model;
	}
</script>

<svelte:head>
	<title>Home</title>
	<meta name="description" content="Svelte demo app" />
</svelte:head>

<section>
	{#if result}
		<h1>
			Sound of {result.emotion}
		</h1>
		<h1>
			{Documents[result.index]}
		</h1>
		<div class="compare">
			<div class="part">
				<h2>Sample A</h2>
				<div class="weight">
					<h3>W 0.0</h3>
					<audio controls>
						<source
							src={get_wav(result.a_model, result.emotion, result.index, 'w0.0')}
							type="audio/wav"
						/>
					</audio>
				</div>

				<div class="weight">
					<h3>W 0.3</h3>
					<audio controls>
						<source
							src={get_wav(result.a_model, result.emotion, result.index, 'w0.3')}
							type="audio/wav"
						/>
					</audio>
				</div>
				<div class="weight">
					<h3>W 0.5</h3>
					<audio controls>
						<source
							src={get_wav(result.a_model, result.emotion, result.index, 'w0.5')}
							type="audio/wav"
						/>
					</audio>
				</div>
				<div class="weight">
					<h3>W 0.7</h3>
					<audio controls>
						<source
							src={get_wav(result.a_model, result.emotion, result.index, 'w0.7')}
							type="audio/wav"
						/>
					</audio>
				</div>
				<div class="weight">
					<h3>W 1.0</h3>
					<audio controls>
						<source
							src={get_wav(result.a_model, result.emotion, result.index, 'w1.0')}
							type="audio/wav"
						/>
					</audio>
				</div>
			</div>
			<div class="part">
				<h2>Sample B</h2>
				<div class="weight">
					<h3>W 0.0</h3>
					<audio controls>
						<source
							src={get_wav(result.b_model, result.emotion, result.index, 'w0.0')}
							type="audio/wav"
						/>
					</audio>
				</div>

				<div class="weight">
					<h3>W 0.3</h3>
					<audio controls>
						<source
							src={get_wav(result.b_model, result.emotion, result.index, 'w0.3')}
							type="audio/wav"
						/>
					</audio>
				</div>

				<div class="weight">
					<h3>W 0.5</h3>
					<audio controls>
						<source
							src={get_wav(result.b_model, result.emotion, result.index, 'w0.5')}
							type="audio/wav"
						/>
					</audio>
				</div>
				<div class="weight">
					<h3>W 0.7</h3>
					<audio controls>
						<source
							src={get_wav(result.b_model, result.emotion, result.index, 'w0.7')}
							type="audio/wav"
						/>
					</audio>
				</div>
				<div class="weight">
					<h3>W 1.0</h3>
					<audio controls>
						<source
							src={get_wav(result.b_model, result.emotion, result.index, 'w1.0')}
							type="audio/wav"
						/>
					</audio>
				</div>
			</div>
		</div>
		<p>Which one do you think is better?</p>
		<div class="chooser">
			<button
				class:selected={selected === result.a_model}
				onclick={() => select_model(result!.a_model)}
			>
				A
			</button>
			<button
				class:selected={selected === result.b_model}
				onclick={() => select_model(result!.b_model)}
			>
				B
			</button>
		</div>
	{:else}
		<h1>Congratulation! You have finished the test</h1>
		<h1>Please download the data</h1>
	{/if}
</section>

<style>
	.selected {
		background-color: yellow;
	}
	.chooser {
		display: flex;
		flex-direction: row;
		margin: 0 1rem;
		gap: 10px;
	}

	.chooser button {
		width: 10em;
		padding: 0;
		display: flex;
		align-items: center;
		justify-content: center;
		border: 0.2;
		touch-action: manipulation;
		font-size: 2rem;
		cursor: pointer;
	}

	section {
		display: flex;
		flex-direction: column;
		justify-content: start;
		align-items: center;
		flex: 0.6;
	}
	.weight {
		display: flex;
		align-items: center;
		h3 {
			flex: 2;
		}
		audio {
			flex: 8;
			min-width: 0;
		}
	}
	.compare {
		display: flex;
		flex-direction: row;
		align-items: center;
		margin: 10px;
	}
	.part {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin: 20px;
		flex: 0.6;
	}

	h1 {
		width: 100%;
	}
</style>
