<script lang="ts">
	import { PROGRESS, ALL_TASKS } from './state.svelte';
</script>

<header>
	<div class="task_left">
		<input
			type="range"
			min="0"
			max={ALL_TASKS}
			class="slider"
			bind:value={PROGRESS.done}
			disabled
		/>
	</div>
</header>

<style>
	header {
		display: flex;
		justify-content: space-between;
	}
	.task_left {
		width: 100%;
		input {
			width: 100%;
		}
		input[type='range']::range-progress {
			background-color: red;
			color: red;
		}
		input[type='range']::-moz-range-thumb {
			visibility: hidden;
		}
		input[type='range']::-webkit-slider-thumb {
			visibility: hidden;
		}
		input[type='range']::-moz-range-progress {
			background-color: skyblue;
			height: 100%;
		}
		input[type='range']::-webkit-progress-value {
			background-color: skyblue;
			height: 100%;
		}
	}
</style>
