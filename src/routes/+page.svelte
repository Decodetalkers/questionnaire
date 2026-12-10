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
    initTasks,
    type Weight
  } from './state.svelte';
  import { onMount } from 'svelte';
  type TwoModel = 'a_model' | 'b_model';
  type Source = {
    [weight in Weight]: {
      src: string | null;
      player: HTMLAudioElement | null;
    };
  };
  type SourceData = {
    [model in TwoModel]: Source;
  };
  let SourceDataBase: SourceData = $state({
    a_model: {
      'w0.0': {
        src: null,
        player: null
      },
      'w0.3': {
        src: null,
        player: null
      },
      'w0.5': {
        src: null,
        player: null
      },
      'w0.7': {
        src: null,
        player: null
      },
      'w1.0': {
        src: null,
        player: null
      }
    },
    b_model: {
      'w0.0': {
        src: null,
        player: null
      },
      'w0.3': {
        src: null,
        player: null
      },
      'w0.5': {
        src: null,
        player: null
      },
      'w0.7': {
        src: null,
        player: null
      },
      'w1.0': {
        src: null,
        player: null
      }
    }
  });
  const weights: Weight[] = ['w0.0', 'w0.3', 'w0.5', 'w0.7', 'w1.0'];
  let selected: Model | null = $state(null);
  let result: Result | undefined = $state(undefined);
  let score_a: number = $state(0);
  let score_b: number = $state(0);
  onMount(() => {
    result = random_result();
    initTasks();

    if (!result) {
      return;
    }
    load_database(result);
  });

  function load_database(result: Result) {
    SourceDataBase.a_model['w0.0'].src = get_wav(
      result.a_model,
      result.emotion,
      result.index,
      'w0.0'
    );
    SourceDataBase.a_model['w0.0'].player?.load();
    SourceDataBase.a_model['w0.3'].src = get_wav(
      result.a_model,
      result.emotion,
      result.index,
      'w0.3'
    );
    SourceDataBase.a_model['w0.3'].player?.load();
    SourceDataBase.a_model['w0.5'].src = get_wav(
      result.a_model,
      result.emotion,
      result.index,
      'w0.5'
    );
    SourceDataBase.a_model['w0.5'].player?.load();
    SourceDataBase.a_model['w0.7'].src = get_wav(
      result.a_model,
      result.emotion,
      result.index,
      'w0.7'
    );
    SourceDataBase.a_model['w0.7'].player?.load();
    SourceDataBase.a_model['w1.0'].src = get_wav(
      result.a_model,
      result.emotion,
      result.index,
      'w1.0'
    );
    SourceDataBase.a_model['w1.0'].player?.load();

    SourceDataBase.b_model['w0.0'].src = get_wav(
      result.b_model,
      result.emotion,
      result.index,
      'w0.0'
    );
    SourceDataBase.b_model['w0.0'].player?.load();
    SourceDataBase.b_model['w0.3'].src = get_wav(
      result.b_model,
      result.emotion,
      result.index,
      'w0.3'
    );
    SourceDataBase.b_model['w0.3'].player?.load();
    SourceDataBase.b_model['w0.5'].src = get_wav(
      result.b_model,
      result.emotion,
      result.index,
      'w0.5'
    );
    SourceDataBase.b_model['w0.5'].player?.load();
    SourceDataBase.b_model['w0.7'].src = get_wav(
      result.b_model,
      result.emotion,
      result.index,
      'w0.7'
    );
    SourceDataBase.b_model['w0.7'].player?.load();
    SourceDataBase.b_model['w1.0'].src = get_wav(
      result.b_model,
      result.emotion,
      result.index,
      'w1.0'
    );
    SourceDataBase.b_model['w1.0'].player?.load();
  }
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
    if (!result) {
      return;
    }
    load_database(result);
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
    <p>
      Decide A and B which will be better. W0.0 - W1.0 is the weight of emotion. W0.0 should be pure
      neutral, and w1.0 should contains the target emotion
    </p>
    <div class="part">
      <h2>Origin Sample</h2>
      <audio controls>
        <source src={ORIGIN_SAMPLE} type="audio/wav" />
      </audio>
    </div>
    <div class="compare">
      <div class="part">
        <h2>Sample A</h2>
        {#each weights as weight (weight)}
          <div class="weight">
            <h3>Weight {weight}</h3>
            <audio controls bind:this={SourceDataBase.a_model[weight].player}>
              <source src={SourceDataBase.a_model[weight].src} type="audio/wav" />
            </audio>
          </div>
        {/each}
      </div>
      <div class="part">
        <h2>Sample B</h2>
        {#each weights as weight (weight)}
          <div class="weight">
            <h3>Weight {weight}</h3>
            <audio controls bind:this={SourceDataBase.b_model[weight].player}>
              <source src={SourceDataBase.b_model[weight].src} type="audio/wav" />
            </audio>
          </div>
        {/each}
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
