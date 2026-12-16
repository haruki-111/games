# games

- [狐火夜行](https://haruki-111.github.io/games/kitsune/) 和風弾幕シューティング（ランキングつき）
- [人生RPG](https://haruki-111.github.io/games/life-rpg/) 自分の人生をRPGとして遊ぶ自己成長ゲーム
- [狐の氷渡り](https://haruki-111.github.io/games/koori/) すべる氷の思考パズル（全30面）

## 開発メモ
- 狐火夜行のゲーム本体は `kitsune/index.html`（1人用）だけを直す
- 直したら `python3 tools/build.py` を実行すると、`kitsune/coop.html`（ふたりで協力）と `kitsune/versus.html`（送り合い対戦）が自動で作り直される
- `.github/workflows/keepalive.yml` が3日ごとにSupabaseへアクセスし、無料プランの自動一時停止を防いでいる

### 狐みくじ（ガチャ）
- コードは `tools/gacha.js` を `kitsune/index.html` に組み込んだもの（直すときは index.html 側を直す）。
- 小判：ログイン5／並10・修羅30・無間100（第一幕・第二幕・協力どれでも、毎回）／対戦勝利10。1回10枚・10連90枚（極以上1つ確定）。
- 並60%・上28%・極9.5%・神2.2%・幻0.3%。200回で幻確定（天井）。被りは小判で返す。
