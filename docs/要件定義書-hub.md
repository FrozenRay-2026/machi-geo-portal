# 自治体オープンデータマップ hub 要件メモ

作成: 2026-12-15 / 状態: 試作完成・ZIP作成まで（未公開。公開は伊藤さんの確認後）

## 目的

姫路市・相生市を除く自治体オープンデータマップ群への入口サイト。
設計思想（公開型GIS＋カタログ一体型、カタログのGeoJSONをリアルタイム
参照しその場でダウンロードできる）を短く紹介し、各マップへ誘導する。

## 掲載（2026-12-15時点）

| 自治体 | URL | 件数 | 内容 | データ源 |
|---|---|---|---|---|
| 大分県 | https://oita-open-data-map.pages.dev | 26 | 生活系＋自然・環境 | 大分県カタログ（BODIK） |
| 港区 | https://minato-open-data-map.pages.dev | 17 | 生活系 | 東京都カタログ |
| 真鶴町 | https://manazuru-open-data-map.pages.dev | 20 | 生活系 | 真鶴町カタログ（BODIK） |
| 茅野市 | https://chino-open-data-map.pages.dev | 17 | 防災系 | 茅野市カタログ（BODIK） |

姫路市・相生市は含めない（伊藤さんの指示）。

## 方式

- 静的サイト（中継不要）。Cloudflare Pagesにそのまま上げられる
- ファイル: `site-hub/`（index.html / style.css / app.js / LICENSE / README.md）
- カードは `app.js` の `SITES` 配列で管理。自治体追加は配列に1件足すだけ
- 色・フォントは各マップサイトと共通（ヘッダー #1f5fa8、非公式表示 #ffe9a8、
  背景 #f7f7f5、バッジ #e67e22）
- スマホはカード1列、PCはグリッド（minmax 280px）
- タイトル「自治体オープンデータマップ」、個人運営・各自治体とは無関係の明示、
  連絡先 chaton.rw@gmail.com、GPL-3.0 LICENSE同梱、GAタグなし

## 検証（2026-12-15）

- node --check（app.js）OK
- jsdomでカード4件の描画、件数バッジ、マップ／カタログリンクURLを確認
- 未検証: 実ブラウザ・実機での見た目


## カタログボタン（2026-12-15追加）

伊藤さんの要望で、各カードの「マップを開く」の横に「カタログを開く」
ボタンを追加。自前でカタログ一覧は作らず、公式カタログの組織ページ
（全データセット一覧。クリックでCSV・PDF等のリソースが見られる）へ
新規タブでリンクする。

- BODIK系（大分・真鶴・茅野・和歌山・佐世保・玉名）:
  `https://data.bodik.jp/organization/<組織コード>`
  （odcs.bodik.jpのトップは新着10件のみのため、全件一覧の組織ページを採用）
- 港区: `https://catalog.data.metro.tokyo.lg.jp/organization/t131032`（268件）
- 高松市: `https://opendata.smartcity-takamatsu.jp/ckan/organization/takamatsu`（111件）

検証: 各URLへcurlで200と件数表示を確認（港区はbot対策でHTML取得不可、
CKAN APIのorganization_showで組織実在・268件と検索結果で一覧表示を確認）。
jsdomでカード8件・ボタン2並び・新規タブを確認。

## カタログボタン訂正（2026-12-15夜）

伊藤さんの訂正要望で、「カタログを開く」は外部の公式カタログではなく
各マップサイト内の自前カタログページ（`<サイトURL>/catalog.html`）へ
リンクする形に変更した（同一タブ）。

- カタログページは共通化構造で生成: `common/catalog.template.html` +
  `common/catalog.js` + `common/catalog.css`。全データセットをカタログAPI
  （CKAN package_search、組織のみで絞る `catalogAllFq`）からリアルタイム
  取得し、検索・形式フィルタ・並び順・30件ずつの遅延表示付きで一覧表示。
  データセットを押すとリソース（CSV・PDF等、形式・サイズ・更新日）が開き、
  各ファイルは公開先URLへ直接リンク（複製・保存しない）。公式カタログへの
  リンクもページ内に置く。マップページのヘッダーにも「カタログ」リンク追加。
- 総件数（2026-12-15実測）: 大分425、港区268、真鶴143、茅野36、高松111、
  和歌山108、佐世保111、玉名29、姫路87（organization:himeji*）。
- 検証: jsdom＋実APIで全9サイト107件合格（件数・展開・リソースリンク・
  形式フィルタ・検索・もっと見る）。未検証: 実ブラウザ・実機、Pages上の中継。
- 公開は未実施（伊藤さんの確認待ち）。hubと各サイト両方の再公開が必要。
