<script lang="ts">
  import { PROGRESS, ALL_TASKS, resetTasks, AGREE } from './state.svelte';
  async function resetTasksAndReload() {
    resetTasks();
    await navigation.reload().finished;
  }
  function visibility() {
    if (AGREE.agree) {
      return 'visible';
    }
    return 'hidden';
  }
</script>

<header style="visibility: {visibility()};">
  <progress max={ALL_TASKS} value={PROGRESS.done}> </progress>
  <button onclick={resetTasksAndReload}> Reset {PROGRESS.done} / {ALL_TASKS}</button>
</header>

<style>
  header {
    width: 100%;
    height: 25px;
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 3px;
    progress {
      height: 100%;
      flex: 8;
      appearance: none;
      border: 0;
      accent-color: skyblue;
    }

    progress::-webkit-progress-bar {
      background-color: white;
      accent-color: skyblue;
      height: 100%;
    }
    progress::-moz-progress-bar {
      background: skyblue;
      accent-color: skyblue;
      height: 100%;
    }
    progress::-webkit-progress-value {
      background: skyblue;
    }

    button {
      height: 100%;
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
