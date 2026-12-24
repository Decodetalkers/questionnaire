<script lang="ts">
  import { agree_on_license, reject_on_license, USER_INFORMATION } from './state.svelte';
  let checked = $state(false);
  function has_formed() {
    return USER_INFORMATION.sex != undefined && USER_INFORMATION.age != undefined;
  }
  function can_go_next() {
    return has_formed() && checked;
  }
</script>

<div class="container">
  <h3>音声主観評価実験&nbsp;説明書</h3>
  <div class="main">
    <h2 class="top">実験参加者の皆様へ</h2>
    <h4 class="right_align">和歌山大学システム工学部工学研究科&nbsp;知的情報処理研究室</h4>
    <h4 class="right_align">作成日: 2026年12月23日</h4>
    <section>
      <h2>(1) 実験の意義・目的</h2>
      <p>
        本実験は、和歌山大学倫理審査委員会に審査を受けて認められたものであり、声質変換、音声合成、音声強調、雑音抑圧などの音声処理技術によって生成・加工された音声について、実際に人間が聴取した際の主観的な印象や品質を評価することを目的としています。具体的には、音声の自然性、聞き取りやすさ、明瞭度、音質、話者らしさ、元の音声との類似性などについて、参加者の皆様に音声を聴いていただき、その印象や評価を回答していただきます。
      </p>
      <p>
        本研究によって得られた知見は、より自然で聞き取りやすい音声合成技術、声質変換技術、音声強調技術の開発に活用されるほか、音声コミュニケーション支援システムや音声情報サービス等の研究開発に役立てられることを目指しています。また、研究成果が将来的に社会実装や商用化に活用される可能性があります。
      </p>
    </section>
    <section>
      <h2>（2）実験参加者の選定および実験内容</h2>
      <h2 class="small">（2－1）実験参加者の選定</h2>
      <p>
        本研究の目的に合致する音声聴取評価データを収集するため、実験参加者を募集しています。参加にあたっては、実験の説明を十分に理解し、ご自身の自由意思に基づいて参加を判断していただきます。
      </p>
      <h2 class="small">（2－2）実験で行っていただくこと</h2>
      <p>参加者の皆様には、以下の内容を行っていただきます。</p>
      <p>① 本実験説明書の内容を確認し、実験への参加に同意していただきます。</p>
      <p>
        ②
        パソコン、ヘッドホンまたはイヤホン等を使用して、Webページ上に提示される音声刺激を聴取していただきます。
      </p>
      <p>
        ③
        聴取した音声について、画面上に表示される設問に従い、音声の自然性、明瞭度、聞き取りやすさ、音質、話者らしさ等を評価していただきます。
      </p>
      <p>
        ④
        必要に応じて、複数の音声を比較し、どちらの音声がより自然であるか、聞き取りやすいかなどを回答していただきます。
      </p>
      <p>
        ⑤
        実験内容によっては、同じ音声を複数回聴取したり、簡単な聴取確認課題に回答したりしていただく場合があります。
      </p>
      <p>
        本実験は、原則としてWebページ上の指示および画面遷移に従って、参加者ご自身で進めていただきます。実験担当者が常時介在するものではありませんので、画面上の説明や指示に従って回答してください。
      </p>
      <p>
        本研究によって得られた知見は、より自然で聞き取りやすい音声合成技術、声質変換技術、音声強調技術の開発に活用されるほか、音声コミュニケーション支援システムや音声情報サービス等の研究開発に役立てられることを目指しています。また、研究成果が将来的に社会実装や商用化に活用される可能性があります。
      </p>
    </section>
    <section>
      <h2>（3）実験に要する時間および中断・再開について</h2>
      <p>
        実験に要する時間は、研究内容や提示する音声刺激の数によって異なりますが、全体で約2時間程度を予定しています。
      </p>
      <p>
        ただし、長時間の音声聴取による疲労や集中力の低下を避けるため、実験は複数のセッションに分けて実施することができます。参加者の皆様は、実験の途中であっても、ご自身の都合や体調に合わせて、いつでも一時中断または休憩することができます。また、当日に実験を最後まで完了する必要はなく、希望される場合には、後日、別の機会に残りの実験を継続して実施することも可能です。
      </p>
      <p>
        後日再開する場合は、原則として中断した箇所または未実施の課題から再開します。ただし、実験の内容や研究上の必要性によっては、評価条件を統一するため、一部の課題を再度実施していただく場合があります。その際は、事前に説明します。
      </p>
      <p>
        なお、一時中断後に再開するかどうかは参加者ご自身の自由意思によります。再開を希望されない場合は、そのまま実験への参加を終了することができます。中断や辞退によって不利益が生じることはありません。
      </p>
    </section>
    <section>
      <h2>（4）実験参加者の権利</h2>
      <h2 class="small">
        （4－1）本実験への参加は、完全に自由意思に基づくものです。実験への参加を希望されない場合は、Web画面上の「同意しない」ボタンをクリックすることで、実験を開始せずに終了することができます。参加しないことによって、参加者に不利益が生じることはありません。
      </h2>
      <h2 class="small">
        （4－2）実験への参加に同意した後であっても、参加者はいつでも実験を中断または終了することができます。実験中に疲労や不快感を感じた場合や、その他の理由により継続が難しいと判断した場合には、無理をせず実験を中断してください。
      </h2>
      <h2 class="small">
        （4－3）実験中は、音声聴取や回答作業を一時中断して休憩することができます。また、当日の実験を中断し、後日改めて残りの実験を継続して実施することも可能です。後日再開する場合は、原則として中断した箇所または未実施の課題から再開します。
      </h2>
      <h2 class="small">
        （4－4）実験を中断した後、再開を希望しない場合は、そのまま実験への参加を終了することができます。実験への参加を途中で取りやめた場合も、不利益が生じることはありません。
      </h2>
      <h2 class="small">
        （4－5）実験内容や手順について不明な点がある場合は、実験担当者へ問い合わせることができます。
      </h2>
    </section>
    <section>
      <h2>（5）実験参加者のプライバシーおよび個人情報の取り扱い</h2>
      <p>
        本実験で収集する情報は、研究目的に必要な範囲に限定します。具体的には、音声に対する評価結果、回答内容、実験条件、実験実施日時等を収集します。
      </p>
      <p>
        研究の目的に応じて、年齢層、性別、聴取経験等の属性情報を収集する場合があります。その場合は、実験開始前に収集項目と目的を説明します。
      </p>
      <p>
        収集したデータは、個人を直接特定できないように、参加者番号等を用いて管理します。氏名、住所、電話番号、メールアドレス等の個人を特定できる情報は、研究データとは分離して管理し、研究成果の公表に使用することはありません。
      </p>
      <p>
        実験を一時中断して後日再開する場合には、中断前後の回答データを適切に対応付けるため、参加者番号等を用いてデータを管理します。この対応付けに必要な情報についても、研究データとは分離して適切に管理します。
      </p>
      <p>
        本実験で得られた研究成果は、学会、学術論文、研究報告書、展示会等で公表する場合がありますが、個人が特定される形で公表することはありません。公表に際しては、原則として匿名化または統計処理したデータを使用します。なお、参加者自身の発話を録音する実験を実施する場合には、録音の有無、利用目的、保存期間および管理方法について、事前に別途説明し、必要な同意を得るものとします。
      </p>
    </section>
    <section>
      <h2>（6）取得した研究データの保管・利用・廃棄</h2>
      <h2 class="small">
        （6－1）実験で取得した研究データは、和歌山大学の関連規程および個人情報保護に関する方針に従い、研究責任者の管理のもとで適切に保管します。
      </h2>
      <h2 class="small">
        （6－2）研究データは、アクセス権限を適切に設定したパソコン、サーバー等に保存し、第三者による不正な閲覧、利用、漏えい等を防止するための安全管理措置を講じます。
      </h2>
      <h2 class="small">
        （6－3）取得した研究データは、本研究の成果を論文等にまとめるため、ならびに研究成果の再検証や関連する継続研究に利用するため、原則として取得後10年間保管します。ただし、大学の規程や研究倫理上の要請により、保管期間が変更される場合があります。
      </h2>
      <h2 class="small">
        （6－4）保管期間終了後は、研究責任者の責任において、電子データの削除や記録媒体の適切な処分等を行います。
      </h2>
      <h2 class="small">（6－5）和歌山大学の個人情報保護方針については、以下をご参照ください。</h2>
      <div class="link">
        <a href="https://www.wakayama-u.ac.jp/sitepolicy/privacypolicy.html">
          https://www.wakayama-u.ac.jp/sitepolicy/privacypolicy.html
        </a>
      </div>
    </section>
    <section>
      <h2>（7）実験が参加者に及ぼす影響および安全への配慮</h2>
      <p>
        本実験では、主に音声を聴取して評価するため、通常は身体への大きな負担を伴うものではありません。ただし、長時間の音声聴取によって、耳の疲労、集中力の低下、軽度の不快感等が生じる可能性があります。
      </p>
      <p>安全に実験を行うため、以下の点にご注意ください。</p>
      <p>
        ①
        音声を聴取する際は、ヘッドホンやイヤホンの音量を適切に設定し、大きすぎる音量で聴取しないでください。
      </p>
      <p>② 実験開始時に音量を確認し、無理なく聴取できる音量に調整してください。</p>
      <p>③ 聴取中に耳の痛み、疲労、不快感等を感じた場合は、直ちに音声の再生を停止してください。</p>
      <p>④ 長時間の連続聴取を避け、必要に応じて適宜休憩を取ってください。</p>
      <p>⑤ 実験中に体調不良等が生じた場合は、いつでも実験を中断または中止することができます。</p>
      <p>
        なお、音声再生機器やパソコン等の環境によって、音量や音質が想定と異なる可能性があります。安全に不安を感じる場合は、実験への参加を取りやめていただいて構いません。
      </p>
    </section>
    <section>
      <h2>（8）謝礼について</h2>
      <p>
        本実験は、研究予算上の都合により、実験参加に対する謝礼、交通費、その他の金銭的な報酬は支給いたしません。
      </p>
      <p>
        実験参加は完全に任意であり、謝礼の有無にかかわらず、参加するかどうかはご自身の自由意思で判断していただきます。
      </p>
    </section>
    <section>
      <h2>（9）実験の中断・中止について</h2>
      <p>
        実験説明書の内容を確認した上で、実験への参加に同意されない場合は、Web画面上の「同意しない」ボタンをクリックしてください。その場合、実験は開始されず、そのまま終了します。
      </p>

      <h2 class="small">② 実験途中の一時中断</h2>
      <p>
        実験開始後、休憩やその他の理由により一時的に中断したい場合は、Web画面上の「一時中断（後日再開）」ボタンをクリックしてください。回答済みのデータが保存され、後日、残りの実験を継続することができます。
      </p>
      <h2 class="small">③ 実験の終了</h2>
      <p>
        実験途中で継続を希望されなくなった場合は、Web画面上の「実験を終了する」ボタンをクリックしてください。その場合、実験は終了し、再開する必要はありません。
      </p>
      <h2 class="small">④ その他の中止事由</h2>
      <p>
        通信障害、Webシステムの不具合、その他の予期しない事態により実験の継続が困難になった場合には、実験を中止または一時停止することがあります。
      </p>
      <p>
        なお、実験への不同意、中断または途中終了によって、参加者に不利益が生じることはありません。実験途中までに取得されたデータの取り扱いについては、本説明書に記載された研究データの管理方針および倫理審査で承認された内容に従います。
      </p>
    </section>
    <section>
      <h2>（10）共同研究機関との研究データの共有</h2>
      <p>
        本研究の成果を高めるため、必要に応じて共同研究機関と研究データを共有する場合があります。
      </p>
      <p>
        その場合、共有するデータは研究目的に必要な範囲に限定し、氏名、住所、電話番号等の個人を直接特定できる情報は共有しません。共同研究機関においても、研究データは適切に管理され、研究目的以外に使用されることはありません。共同研究機関とのデータ共有については、必要に応じて各機関の倫理審査等の手続きを経て実施します。
      </p>
    </section>
    <section class="final_session">
      <h2>（11）本実験に関するお問い合わせ先</h2>
      <p>実験責任者：陳 金輝</p>
      <p>所属：和歌山大学 システム工学部・大学院システム工学研究科</p>
      <p>研究室：知的情報処理研究室</p>
      <p>E-mail：ckinki@wakayama-u.ac.jp</p>
      <p>住所：〒640-8510 和歌山県和歌山市栄谷930</p>
      <p>和歌山大学 システム工学部</p>
      <p>電話番号：073-457-8469</p>
      <p>以上</p>
      <p>本実験へのご理解とご協力をお願いいたします。</p>
    </section>
    <section class="border"></section>
    <section>
      <h2>以下は、Web pageの同意ボタンのところに記述する文</h2>
      <h2>参加者情報</h2>
      <div class="form">
        <div class="form_line">
          <p class="form_label">年齢</p>
          <p class="form_content">
            満 <input type="number" bind:value={USER_INFORMATION.age} />歳
          </p>
        </div>
        <div class="form_line">
          <p class="form_label">性別</p>
          <div class="form_content sex_select">
            <div>
              <input
                type="checkbox"
                id="boy"
                value="boy"
                onclick={(e) => {
                  const checked_target = e.target;
                  if (!checked_target) {
                    return;
                  }
                  const checked_target_2 = checked_target as HTMLInputElement;
                  if (checked_target_2.checked) {
                    USER_INFORMATION.sex = 'boy';
                  } else {
                    USER_INFORMATION.sex = undefined;
                  }
                }}
                checked={USER_INFORMATION.sex == 'boy'}
              />

              <label for="boy"> 男性 </label>
            </div>
            <div>
              <input
                type="checkbox"
                id="girl"
                onclick={(e) => {
                  const checked_target = e.target;
                  if (!checked_target) {
                    return;
                  }
                  const checked_target_2 = checked_target as HTMLInputElement;
                  if (checked_target_2.checked) {
                    USER_INFORMATION.sex = 'girl';
                  } else {
                    USER_INFORMATION.sex = undefined;
                  }
                }}
                checked={USER_INFORMATION.sex == 'girl'}
              />

              <label for="girl"> 女性 </label>
            </div>
            <div>
              <input
                type="checkbox"
                id="other"
                onclick={(e) => {
                  const checked_target = e.target;
                  if (!checked_target) {
                    return;
                  }
                  const checked_target_2 = checked_target as HTMLInputElement;
                  if (checked_target_2.checked) {
                    USER_INFORMATION.sex = 'other';
                  } else {
                    USER_INFORMATION.sex = undefined;
                  }
                }}
                checked={USER_INFORMATION.sex == 'other'}
              />

              <label for="others"> その他 </label>
            </div>
            <div>
              <input
                type="checkbox"
                id="reject"
                onclick={(e) => {
                  const checked_target = e.target;
                  if (!checked_target) {
                    return;
                  }
                  const checked_target_2 = checked_target as HTMLInputElement;
                  if (checked_target_2.checked) {
                    USER_INFORMATION.sex = 'no_reply';
                  } else {
                    USER_INFORMATION.sex = undefined;
                  }
                }}
                checked={USER_INFORMATION.sex == 'no_reply'}
              />

              <label for="reject"> 回答しない </label>
            </div>
          </div>
        </div>
      </div>
    </section>
    <section>
      <p class="bold_p">
        私は実験説明書によって、実験の目的内容並びに被験者の被る利益や不利益の可能性及び権利についての説明を受け、これらの内容を十分に理解して検討した上で、自由な意志で本実験に参加することに同意します。同意できない場合は、当Webから退出お願いします。
      </p>
    </section>
  </div>
  <div>
    <input type="checkbox" bind:checked id="checkbox" disabled={!has_formed()} />
    <label for="checkbox"> 上記の内容を確認しました </label>
  </div>
  <div class="button_group">
    <button onclick={agree_on_license} disabled={!can_go_next()}> 同意 </button>
    <button onclick={reject_on_license} disabled={!can_go_next()}> 同意しない </button>
  </div>
</div>

<style>
  .button_group {
    width: 100%;
    display: flex;
    flex-direction: row;
    gap: 30px;
    align-items: center;
    justify-content: center;
  }
  .form {
    display: flex;
    flex-direction: column;
    width: 95%;
  }
  .bold_p {
    font-weight: bold;
  }
  p input {
    margin-left: 3px;
    margin-right: 3px;
    width: 40px;
  }
  .form_line {
    display: flex;
    width: 100%;
    flex-direction: row;
    align-items: start;
  }
  .form p {
    margin-top: 3px;
    margin-bottom: 3px;
  }
  .form p::before {
    content: '';
    display: inline-block;
    width: 0px;
  }
  .form_label {
    flex: 4;
  }
  .form_content {
    flex: 8;
  }
  .sex_select {
    display: flex;
    flex-direction: row;
    gap: 20px;
  }
  .border {
    margin-top: 20px;
    margin-bottom: 20px;
    width: 100%;
    border-top: 2px solid black;
  }
  section h2 {
    font-weight: bold;
  }
  .top {
    font-weight: bold;
  }
  section .small {
    font-weight: normal;
  }
  section {
    width: 100%;
  }
  .link {
    width: 100%;
    display: flex;
    align-items: center;
    flex-direction: column;
    justify-content: center;
  }
  section p::before {
    content: '';
    display: inline-block;
    width: 15px;
  }
  .final_session p {
    margin: 5px;
  }
  .final_session p::before {
    content: '';
    display: inline-block;
    width: 0px;
  }
  .main {
    width: 90%;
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
    overflow: hidden;
  }

  .right_align {
    width: 100%;
    text-align: end;
    margin: 0;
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
