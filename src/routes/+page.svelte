<script lang="ts">
	import {
		random_result,
		get_wav,
		type Result,
		Documents,
		type Model,
		finish_one,
		HubertState,
		NoHubertState,
		updateTasks,
		ORIGIN_SAMPLE,
		initTasks
	} from './state.svelte';
	import { onMount } from 'svelte';
	let selected: Model | null = $state(null);
	let result: Result | undefined = $state(undefined);
	let score_a: number = $state(0);
	let score_b: number = $state(0);
	onMount(() => {
		result = random_result();
		initTasks();
	});
	function select_model(model: Model) {
		selected = model;
	}

	function download() {
		let a = document.createElement('a');
		a.href = `data:text/plain;charset=utf-8,${JSON.stringify(HubertState)}`;
		a.download = 'hubert.json';
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
		a = document.createElement('a');
		a.href = `data:text/plain;charset=utf-8,${JSON.stringify(NoHubertState)}`;
		a.download = 'nohubert.json';
		document.body.appendChild(a);
		a.click();
		document.body.removeChild(a);
	}

	function next() {
		if (selected == undefined) {
			alert('You have to choose one that you think is best');
			return;
		}
		if (score_a * score_b == 0) {
			alert('You need to give a score which is not zero');
			return;
		}
		if (result!.a_model == 'model_1d') {
			NoHubertState.score.push(score_a);
			HubertState.score.push(score_b);
		} else {
			NoHubertState.score.push(score_b);
			HubertState.score.push(score_a);
		}
		if (selected == 'model_1d') {
			NoHubertState.vote += 1;
		} else {
			HubertState.vote += 1;
		}
		finish_one(result!.emotion, result!.index);
		score_b = 0;
		score_a = 0;
		selected = null;
		updateTasks();
		result = random_result();
	}
</script>

<svelte:head>
	<title>Questionnaire</title>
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
		<div class="part">
			<h2>Origin Sample</h2>
			<audio controls>
				<source src={ORIGIN_SAMPLE} type="audio/wav" />
			</audio>
		</div>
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

		<div class="container">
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
			<p>Similarity of A = {score_a}</p>
			<input type="range" min="0" max="100" class="slider" bind:value={score_a} />
			<p>Similarity of B = {score_b}</p>
			<input type="range" min="0" max="100" class="slider" bind:value={score_b} />
			<button class="next" onclick={next}> Next </button>
		</div>
	{:else}
		<h1>Congratulation! You have finished the test</h1>
		<h1>Please download the data</h1>
		<button class="next" onclick={download}> Download </button>
	{/if}
</section>

<style>
	.container {
		width: 100%;
		display: flex;
		flex-direction: column;
		align-items: center;
	}
	.slider {
		width: 90%;
	}
	.selected {
		background-color: yellow;
	}
	.next {
		margin-top: 50px;
		width: 15em;
		padding: 0;
		display: flex;
		background-color: skyblue;
		align-items: center;
		justify-content: center;
		border: 0.2;
		touch-action: manipulation;
		font-size: 2rem;
		cursor: pointer;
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
