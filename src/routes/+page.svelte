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
    USER_INFORMATION,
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
  let narutral_score_a: number = $state(0);
  let score_b: number = $state(0);
  let narutral_score_b: number = $state(0);
  let loaded = $state(false);
  onMount(() => {
    result = random_result();
    initTasks();

    if (!result) {
      loaded = true;
      return;
    }
    load_database(result);
    loaded = true;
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
    const data = {
      user_info: USER_INFORMATION,
      hubert_state: HubertState,
      nohubert_state: NoHubertState,
      fair_state: FairState
    };
    a.href = `data:text/plain;charset=utf-8,${JSON.stringify(data)}`;
    a.download = 'result.json';
    document.body.appendChild(a);
    a.click();
  }

  function next() {
    if (selected.base == null || selected.target == null || selected.neutral == null) {
      alert('You have to choose one that you think is best');
      return;
    }
    if (score_a * score_b * narutral_score_a * narutral_score_b == 0) {
      alert('You need to give a score which is not zero');
      return;
    }
    if (result!.a_model == 'model_1d') {
      NoHubertState.similarity_score.push(score_a);
      HubertState.similarity_score.push(score_b);
      NoHubertState.narutral_score.push(narutral_score_a);
      HubertState.narutral_score.push(narutral_score_b);
    } else {
      NoHubertState.similarity_score.push(score_b);
      HubertState.similarity_score.push(score_a);
      NoHubertState.narutral_score.push(narutral_score_b);
      HubertState.narutral_score.push(narutral_score_a);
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
    narutral_score_a = 0;
    narutral_score_b = 0;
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
  {#if !loaded}
    <div>Loading .......</div>
  {:else if REJECT.reject}
    <h1>まだ参加したいなら、以下のブータンを押してください。</h1>
    <button class="next" onclick={consider_again}> まだ考え直します </button>
  {:else if !AGREE.agree}
    <Agree />
  {:else if result}
    <section class="explanation">
      <h2>実験の進め方</h2>
      <p>本実験は、感情を段階的に操作する能力を評価することを目的としています。</p>
      <p>
        まず、元となるサンプル音声をお聴きください。その後、AとBの2つの音声を聴き比べ、指定された条件に合うと思う方を選択してください。
      </p>

      <p>どちらの音声が条件に合っているか判断できない場合は、「わからない」を選択してください。</p>
      <p>続いて、以下の2つの観点について、それぞれ1～5点で評価してください。</p>
      <ul>
        <li>
          <strong>
            話者性の維持 (類似度 Similarity)
          </strong>：元の音声と比べて、話者の声の特徴が維持されているか。
        </li>
        <li>
          <strong>
            発話内容の明瞭度と維持 (自然度 Narutralness)
          </strong>：合成音声中に雑音が入るかどうか、発話内容が正しく発話内容が正しく維持されているか
        </li>
      </ul>
      <h2>感情の評価に関する注意事項</h2>
      <p>
        指定された感情が適切に伝わっているかだけでなく、<strong>
          意図していない別の感情が混ざっていないかという
        </strong>点にも注意して評価してください。
      </p>
      <p>
        もし、指定された感情以外の感情も混ざっているように感じた場合は、その程度に応じて評価を下げてください。
      </p>
      <p>
        なお、この評価は音声間の類似度を評価するものではありません。指定された感情が適切に表現されているか、また、余計な感情が混在していないかという観点から判断してください。
      </p>
      <h2>実験の中断・再開について</h2>
      <p>
        <strong>
          本ページでは回答データが自動的に保存（キャッシュ）されるため、途中で実験を中断してページを閉じても構いません。
        </strong> 後から再開することもできますので、焦らず、ご自身のペースで取り組んでください。
      </p>
    </section>
    <h1>
      {result.emotion} の音声
    </h1>
    <h1>
      発話内容: {Documents[result.index]}
    </h1>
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
      <section class="selection_session" id="similarity">
        <p>
          <strong>類似度(Similarity)</strong>: 点数は(1, 2, 3, 4,
          5)から任意１つの整数値で評価するように，1 が非常に悪い音声，5
          を非常に良い音声として，【各自主観的評価】し，値を入力ください。
        </p>
        <p>Aと本来の音声の類似度 : {score_a}</p>
        <input type="range" min="0" max="5" class="slider" bind:value={score_a} />
        <p>Bと本来の音声の類似度 : {score_b}</p>
        <input type="range" min="0" max="5" class="slider" bind:value={score_b} />
      </section>

      <section class="selection_session" id="natural">
        <p>
          <strong>自然度(Narutralness)</strong>: 点数は(1, 2, 3, 4,
          5)から任意１つの整数値で評価するように，1 が非常に悪い音声，5
          を非常に良い音声として，【各自主観的評価】し，値を入力ください。
        </p>
        <p>Aの自然度 : {narutral_score_a}</p>
        <input type="range" min="0" max="5" class="slider" bind:value={narutral_score_a} />
        <p>Bの自然度 : {narutral_score_b}</p>
        <input type="range" min="0" max="5" class="slider" bind:value={narutral_score_b} />
      </section>
      <button class="next" onclick={next}> Next </button>
    </div>
  {:else}
    <h1>実験終了</h1>
    <p>長時間にわたるご回答、誠にお疲れ様でした。</p>
    <p>
      ご回答いただいた結果は、ファイルとして自動生成されます。生成されたファイルをダウンロードし、以下のMicrosoft
      Formsよりご提出ください。
    </p>
    <button class="next" onclick={download}> Download </button>
    <p>
      URI: <a
        href="https://forms.cloud.microsoft/Pages/ResponsePage.aspx?id=ITZ7AXkYXkypqfgQAq4Y3U6Y1uQWBqdLoiM4kSAV3ZFUNUlFQlFLWVMxSE9LUFRWMFdOTUcyVjhSSC4u"
      >
        Microsoft Form
      </a>
    </p>
    <p>このたびは、お忙しい中、本実験にご協力いただき、誠にありがとうございました。</p>
  {/if}
</section>

<style>
  .selection_session {
    display: flex;
    flex-direction: column;
    width: 100%;
    margin-top: 30px;
  }
  .explanation {
    display: flex;
    flex-direction: column;
    align-items: start;
    width: 80%;
  }
  .explanation h2 {
    font-weight: bold;
  }
  .explanation p {
    margin: 3px;
  }
  .explanation ul {
    width: 80%;
  }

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
    width: 60%;
    padding: 0;
    display: flex;
    background-color: skyblue;
    align-items: center;
    justify-content: center;
    border: 0.2;
    touch-action: manipulation;
    font-size: 2rem;
    cursor: pointer;
    @media screen and (max-width: 400px) {
      font-size: 1em;
    }
  }
  .chooser {
    width: 100%;
    display: flex;
    flex-direction: row;
    margin: 0 1rem;
    gap: 10px;
  }

  .chooser button {
    width: 30%;
    padding: 0;
    display: flex;
    align-items: center;
    justify-content: center;
    border: 0.2;
    touch-action: manipulation;
    font-size: 2rem;
    cursor: pointer;
    @media screen and (max-width: 600px) {
      font-size: 1em;
    }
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
    @media screen and (max-width: 600px) {
      flex-direction: column;
      audio {
        width: 100%;
        min-width: 0;
      }
    }
  }
  .compare {
    display: flex;
    flex-direction: row;
    align-items: center;
    margin: 10px;

    @media screen and (max-width: 600px) {
      margin: 2px;
    }
  }
  .part {
    display: flex;
    flex-direction: column;
    align-items: center;
    margin: 20px;
    flex: 0.6;
    @media screen and (max-width: 600px) {
      margin: 2px;
    }
  }

  h1 {
    width: 100%;
  }
</style>
