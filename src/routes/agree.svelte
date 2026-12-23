<script lang="ts">
  import { agree_on_license } from './state.svelte';
  let checked = $state(false);
</script>

<div class="container">
  <p>実験の説明について</p>
  <ul class="main">
    <li>実験実施者は和歌山大学陳研究室の陳宏涛です。</li>
    <li>
      <p>
        和歌山大学システム工学部陳研究室では、提供したサンプルへへの応答を集め、その答えをモデルの性能の指標としています
      </p>
      <p>本研究では合成音声の感情の再現を目的としています</p>
    </li>
  </ul>
  <div>
    <input type="checkbox" bind:checked id="checkbox" />
    <label for="checkbox"> 以上の内容を読みました </label>
  </div>
  <button onclick={agree_on_license} disabled={!checked}> 同意 </button>
</div>

<style>
  .main {
    width: 80%;
    display: flex;
    flex-direction: column;
    align-items: start;
  }

  .container {
    width: 100%;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
  }
  button {
    margin-top: 3px;
    width: 20%;
    padding: 0;
    display: flex;
    background-color: skyblue;
    align-items: center;
    justify-content: center;
    border: 0.2;
    touch-action: manipulation;
    font-size: 1rem;
    cursor: pointer;
  }
</style>
