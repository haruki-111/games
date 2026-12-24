# games

- [狐火夜行](https://accountabc999.github.io/games/kitsune/) 和風弾幕シューティング（ランキングつき）
- [人生RPG](https://accountabc999.github.io/games/life-rpg/) 自分の人生をRPGとして遊ぶ自己成長ゲーム
- [狐の氷渡り](https://accountabc999.github.io/games/koori/) すべる氷の思考パズル（全30面）

## 開発メモ
- 狐火夜行のゲーム本体は `kitsune/index.html`（1人用）だけを直す
- 直したら `python3 tools/build.py` を実行すると、`kitsune/coop.html`（ふたりで協力）と `kitsune/versus.html`（送り合い対戦）が自動で作り直される
- `.github/workflows/keepalive.yml` が3日ごとにSupabaseへアクセスし、無料プランの自動一時停止を防いでいる

### 狐みくじ（ガチャ）
- `kitsune/index.html` の「狐みくじ（ガチャ）と小判」の部分。もらえる数は `CN` にまとめてある。
- 小判：ログイン10／夜ひとつ 並1・修羅2・無間3／クリア 第一幕20・50・120、第二幕30・70・150、協力10・25・60（第二幕15・35・75）／初クリア+100／対戦 勝15・負3／実績20。
- 1回10枚・10連90枚（極以上1つ確定）。並60%・上28%・極9.5%・神2.2%・幻0.3%。200回で幻確定（天井）。被りは小判で返す。

### ウェブに置くための対策
- ランキング：Supabase の関数でチェック（1夜あたり平均 50万点×難易度の倍率まで、クリアは最終夜のみ、同じ人は10秒（対戦20秒）あけないと送れない、1分間の新規の数に上限）。
- `sw.js`：いつも最新版を先に取りに行き、つながらないときだけ保存したものを使う。
- 狐火夜行のタイトル画面に「データの引き継ぎ」（KB1- で始まるコード）。
- `about.html`（このサイトについて）、`404.html`。

### 結果をシェア
- 終わりの画面（1人用・協力・対戦）の「結果をシェア」。画像はその場で canvas に描く（サーバーには送らない）。
- iPhone などは共有シート（navigator.share）、使えないときは X・LINE・画像を保存のボタン。名前を入れるかは選べる。
- 協力・対戦への追加は `tools/coop_5_share.py`・`tools/versus_4_share.py`。

### 狐札（きつねふだ）`fuda/`
- 和風カードバトル（全3章×8か所）。リンクを知っている人だけ（noindex・サイトマップなし・トップページからのリンクなし）。
- ソースは `tools/fuda/`（logic.js＝ルール、art.js＝絵、ui.js＝画面、style.css）。`python3 tools/fuda/build.py` で `fuda/index.html` を作る。
- `node tools/fuda/sim.js 400 0` で自動プレイの勝率を見て難しさを調整（段位0で自動プレイが約14%）。

### 百鬼合戦（ひゃっきかっせん）`kassen/`
- 妖怪を呼び出して城を落とし合うリアルタイム対戦。CPU（見習い・手練れ・大将）と、合言葉で友だちと対戦。リンクだけ（noindex）。
- ソースは `tools/kassen/`（sim.js＝試合のルール、ai.js＝CPU、ui.js＝画面、net.js＝通信）。妖怪の絵は `tools/fuda/art.js` を共有。`python3 tools/kassen/build.py` で作る。
- 通信は部屋を作った人が試合を計算し、0.1秒ごとに様子を送る（Supabase Realtime、チャンネル `hyakki-合言葉`）。
- `tools/kassen/runtest.sh 200 1 1` で CPU どうしを戦わせてバランスを確認。

### 化かし鬼ごっこ `bakashi/`
- 攻撃できない狐が、妖怪どうしをぶつけたり石灯籠・壁に突っこませたりして倒すアクション。全十二夜、主は第四・八・十二夜。リンクだけ（noindex）。
- 世界ランキングは Supabase の `bakashi_scores`（bakashi_submit・bakashi_top・bakashi_myrank）。1夜あたり平均60万点×難易度の倍率まで、同じ人は10秒あける。
- ソースは `tools/bakashi/`（game.js＝ルール、ui.js＝描画と画面）。妖怪の絵は `tools/fuda/art.js` を共有。`python3 tools/bakashi/build.py` で作る。

### 時の狐 `toki/`・鏡の狐 `kagami/`・影渡り `kage/`
- 3つとも共通の土台 `tools/arcade/shell.js`（タイトル・難易度・操作・結果・世界ランキング）の上に、それぞれ `toki.js` `kagami.js` `kage.js` をのせている。`python3 tools/arcade/build.py` で3つとも作る。リンクだけ（noindex）。
- 世界ランキングは Supabase の `arcade_scores`（game 列で区別。arcade_submit・arcade_top・arcade_myrank）。1面あたりの上限：時の狐 20万、鏡・影 8万 ×難易度の倍率（1・2・4）。

### 狐火夜行 第三幕「月の都へ」（kitsune/index.html の中）
- 第二幕のどれかで第五夜を越えると解放（save.u3、または第二幕の wave≥6／クリア）。三つの道：百鬼騒乱（DIFFS3[1]）・三面鏡（[0]）・百鬼夜宴（[2]）。表示順は ORD(3)=[1,0,2]。
- 加護は第二幕＋8つ（UP3）。ボス：雲外鏡・百々目鬼・九尾（BOSS[7..9]）。ザコは見た目だけ空の妖怪（SPR3、図鑑は s3〜）。
- ランキングは kitsune_scores の diff＝san1・san2・san4（倍率5.5）。

### 狐火夜行の英語対応
- 英語の設定の端末では自動で英語になる（タイトル下の「English / 日本語」で切りかえ、`?lang=en` でも可）。設定は save.lang。
- 訳は `tools/i18n/kitsune_en_*.tsv`（日本語<TAB>英語、`{0}` は何が入ってもよい部分、空にするときは ∅）。`python3 tools/build.py` で index.html に埋めこまれ、協力・対戦にも入る。
- 画面の文字（DOM と canvas）を表示するときに辞書で置きかえるので、ゲームのコードの日本語はそのままでよい。新しい文言を足したら tsv にも1行足す。
- 第三幕の流れ（2026/12/18〜）：三面鏡（入門・最後は雲外鏡）→ 百鬼騒乱（最後は百々目鬼）→ 百鬼夜宴（三面鏡と騒乱の第十夜突破で開く・最後は九尾）。中ボスは BOSS[10..15]（BID3）。
- 第三幕の敵は act3Enemy で撃つ（ビーム G.bm・分裂 split・機雷 mine・戻り back・追尾 hm/life・はね返り bn）。なぎ払いビームは必ず「安全な側」が残る向きにすること。
- 第三幕は 2026/12/18 に全員へ公開（ok3=true、RK3=true）。作り直す前の第三幕のランキング記録は kitsune_scores_act3_old に保管。
