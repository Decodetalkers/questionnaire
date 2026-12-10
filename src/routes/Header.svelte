<script lang="ts">
  import { PROGRESS, ALL_TASKS, resetTasks } from './state.svelte';
  async function resetTasksAndReload() {
    resetTasks();
    await navigation.reload().finished;
  }
</script>

<header>
  <input type="range" min="0" max={ALL_TASKS} class="slider" bind:value={PROGRESS.done} disabled />
  <button onclick={resetTasksAndReload}> Reset </button>
</header>

<style>
  header {
    width: 100%;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 3px;
    input {
      flex: 8;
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
    button {
      padding: 0;
      display: flex;
      background-color: skyblue;
      align-items: center;
      justify-content: center;
      touch-action: manipulation;
      cursor: pointer;
      flex: 2;
    }
  }
</style>
