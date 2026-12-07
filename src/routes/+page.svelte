<script lang="ts">
	import Counter from './Counter.svelte';
	import { random_result, get_wav, type Result, Documents } from './state.svelte';
	import { onMount } from 'svelte';
	function gain_result2(): Result | undefined {
		return random_result();
	}
	let result: Result | undefined = $state(undefined);
	onMount(() => {
		result = gain_result2();
	});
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
