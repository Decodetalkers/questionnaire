<script lang="ts">
  import {
    random_result,
    get_wav,
    get_neutral_wav,
    type Result,
    Documents,
    type Model,
    finish_one,
    HubertState,
    NoHubertState,
    FairState,
    updateTasks,
    initTasks,
    AGREE,
    REJECT,
    consider_again,
    type Weight
  } from './state.svelte';
  import { onMount } from 'svelte';
  import Agree from './Agree.svelte';
  type Source = {
    [weight in Weight]: {
      src: string | null;
      player: HTMLAudioElement | null;
    };
  };
  type SourceData = {
    neutral: {
      src: string | null;
      player: HTMLAudioElement | null;
    };
    a_model: Source;
    b_model: Source;
  };
  let SourceDataBase: SourceData = $state({
    neutral: {
      src: null,
      player: null
    },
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

  type SelectType = 'base' | 'neutral' | 'target';
  type SelectModel = {
    [ty in SelectType]: Model | 'fair' | null;
  };
  let selected: SelectModel = $state({
    base: null,
    neutral: null,
    target: null
  });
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

    SourceDataBase.neutral.src = get_neutral_wav(result.index);
    SourceDataBase.neutral.player?.load();
  }
  function select_model(model: Model | 'fair', tp: SelectType) {
    selected[tp] = model;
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
    a = document.createElement('a');
    a.href = `data:text/plain;charset=utf-8,${JSON.stringify(FairState)}`;
    a.download = 'fair.json';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function next() {
    if (selected.base == null || selected.target == null || selected.neutral == null) {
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
    if (selected.base == 'model_1d') {
      NoHubertState.vote += 1;
    } else if (selected.base == 'model_2d') {
      HubertState.vote += 1;
    } else {
      FairState.vote += 1;
    }
    if (selected.neutral == 'model_1d') {
      NoHubertState.neutral_vote += 1;
    } else if (selected.base == 'model_2d') {
      HubertState.neutral_vote += 1;
    } else {
      FairState.neutral_vote += 1;
    }
    if (selected.target == 'model_1d') {
      NoHubertState.target_vote += 1;
      NoHubertState[`${result!.emotion}_vote`] += 1;
    } else if (selected.base == 'model_2d') {
      HubertState.target_vote += 1;
      HubertState[`${result!.emotion}_vote`] += 1;
    } else {
      FairState.target_vote += 1;
      FairState[`${result!.emotion}_vote`] += 1;
    }
    finish_one(result!.emotion, result!.index);
    score_b = 0;
    score_a = 0;
    selected = {
      base: null,
      neutral: null,
      target: null
    };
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
  {#if REJECT.reject}
    <h1>まだ参加したいなら、以下のブータンを押してください。</h1>
    <button class="next" onclick={consider_again}> まだ考え直します </button>
  {:else if !AGREE.agree}
    <Agree />
  {:else if result}
    <h1>
      {result.emotion} の音声
    </h1>
    <h1>
      発話内容: {Documents[result.index]}
    </h1>
    <p>
      本実験は感情の段階的な操作能力を測ることを目的とする。まずは本来のサンプルの音声聞いてもらう。そしてAとBの中から条件に合う選択肢を選ぶ。そして話者性が維持できているかどうか、内容が維持できているかどうか、を1から５までの点数で評価する。どっちが良いかわからない場合は「わからない」を選択してください。
    </p>
    <p>
      感情が伝わるとき、他の感情が混ざっていないかどうかを注意してほしい。もし他の感情感情が混ざっているように感じるなら、評価を下げてください。この意見は類似度の評価とは関係ない。
    </p>
    <p>
      PS:
      本ページはデータをキャッシュしているので、中途までやってページを閉じても構わない。ゆっくりやってください
    </p>
    <div class="part">
      <h2>本来のサンプル</h2>
      <audio controls bind:this={SourceDataBase.neutral.player}>
        <source src={SourceDataBase.neutral.src} type="audio/wav" />
      </audio>
    </div>
    <div class="compare">
      <div class="part">
        <h2>サンプル A</h2>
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
        <h2>サンプル B</h2>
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
      <p>どちらの感情は一番段階感がある?</p>
      <div class="chooser">
        <button
          class:selected={selected.base === result.a_model}
          onclick={() => select_model(result!.a_model, 'base')}
        >
          A
        </button>
        <button
          class:selected={selected.base === result.b_model}
          onclick={() => select_model(result!.b_model, 'base')}
        >
          B
        </button>
        <button
          class:selected={selected.base === 'fair'}
          onclick={() => select_model('fair', 'base')}
        >
          わからない
        </button>
      </div>
      <p>どちらのW0.0のところはNeutralが一番伝わる?</p>
      <div class="chooser">
        <button
          class:selected={selected.neutral === result.a_model}
          onclick={() => select_model(result!.a_model, 'neutral')}
        >
          A
        </button>
        <button
          class:selected={selected.neutral === result.b_model}
          onclick={() => select_model(result!.b_model, 'neutral')}
        >
          B
        </button>
        <button
          class:selected={selected.neutral === 'fair'}
          onclick={() => select_model('fair', 'neutral')}
        >
          わからない
        </button>
      </div>
      <p>どちらのW1.0のところは{result.emotion}が一番伝わる?</p>
      <div class="chooser">
        <button
          class:selected={selected.target === result.a_model}
          onclick={() => select_model(result!.a_model, 'target')}
        >
          A
        </button>
        <button
          class:selected={selected.target === result.b_model}
          onclick={() => select_model(result!.b_model, 'target')}
        >
          B
        </button>
        <button
          class:selected={selected.target === 'fair'}
          onclick={() => select_model('fair', 'target')}
        >
          わからない
        </button>
      </div>
      <p>
        類似度: 点数は(1, 2, 3, 4, 5)から任意１つの整数値で評価するように，1 が非常に悪い音声，5
        を非常に良い音声として，【各自主観的評価】し，値を入力ください。
      </p>
      <p>Aと本来の音声の類似度 : {score_a}</p>
      <input type="range" min="0" max="5" class="slider" bind:value={score_a} />
      <p>Bと本来の音声の類似度 : {score_b}</p>
      <input type="range" min="0" max="5" class="slider" bind:value={score_b} />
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
