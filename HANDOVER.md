# まちジオポータル／オープンデータマップ 引き継ぎ

最終更新：2026-12-16 08:05 JST

**このファイルは常に最新版を保つこと。** サイトの保守・修正・公開・自治体追加などの作業をしたら、作業の最後に必ずこの HANDOVER.md を更新すること（最終更新日時、公開状況、変更点、未決事項）。別のAIが文脈ゼロでこのファイルだけ読んで作業を続けられる状態を維持する。

オーナー：伊藤玲さん。連絡先としてサイトに掲載しているのは chaton.rw@gmail.com。
作業ディレクトリ：`~/workspace/himeji-webgis/`

---

## 1. サイト一覧と公開状況

すべて Cloudflare Pages（direct upload方式、Git連携なし）。プロジェクト名はサブドメインと同名。

| サイト | URL | Pagesプロジェクト | 公開状況 |
|---|---|---|---|
| まちジオポータル（hub） | https://open-data-map-hub.pages.dev | open-data-map-hub | 公開中。カード8件（追加21件分はZIP生成済み・未公開。公開時は29件） |
| 大分県 | https://oita-open-data-map.pages.dev | oita-open-data-map | 公開中 |
| 港区 | https://minato-open-data-map.pages.dev | minato-open-data-map | 公開中 |
| 真鶴町 | https://manazuru-open-data-map.pages.dev | manazuru-open-data-map | 公開中 |
| 茅野市 | https://chino-open-data-map.pages.dev | chino-open-data-map | 公開中 |
| 高松市 | https://takamatsu-open-data-map.pages.dev | takamatsu-open-data-map | 公開中 |
| 和歌山県 | https://wakayama-open-data-map.pages.dev | wakayama-open-data-map | 公開中 |
| 佐世保市 | https://sasebo-open-data-map.pages.dev | sasebo-open-data-map | 公開中 |
| 玉名市 | https://tamana-open-data-map.pages.dev | tamana-open-data-map | 公開中 |
| 竹田市 | https://taketa-open-data-map.pages.dev（予定） | taketa-open-data-map（未作成） | **未公開**。2026-12-16にZIP生成済み（taketa-open-data-map.zip）、hubカード追加済み（hub ZIP再生成済み・未公開）。公開前に伊藤さん確認 |
| 宇城市 | https://uki-open-data-map.pages.dev（予定） | uki-open-data-map（未作成） | **未公開**。同上（uki-open-data-map.zip） |
| 飯塚市 | https://iizuka-open-data-map.pages.dev（予定） | iizuka-open-data-map（未作成） | **未公開**。同上（iizuka-open-data-map.zip） |
| 豊中市 | https://toyonaka-open-data-map.pages.dev（予定） | toyonaka-open-data-map（未作成） | **未公開**。同上（toyonaka-open-data-map.zip） |
| 豊岡市 | https://toyooka-open-data-map.pages.dev（予定） | toyooka-open-data-map（未作成） | **未公開**。同上（toyooka-open-data-map.zip） |
| 福崎町 | https://fukusaki-open-data-map.pages.dev（予定） | fukusaki-open-data-map（未作成） | **未公開**。2026-12-16にZIP生成済み、hubカード追加済み（hub ZIP再生成済み・未公開）。公開前に伊藤さん確認 |
| 松原市 | https://matsubara-open-data-map.pages.dev（予定） | matsubara-open-data-map（未作成） | **未公開**。同上 |
| 福岡県 | https://fukuoka-open-data-map.pages.dev（予定） | fukuoka-open-data-map（未作成） | **未公開**。同上 |
| 鹿児島県 | https://kagoshima-open-data-map.pages.dev（予定） | kagoshima-open-data-map（未作成） | **未公開**。同上 |
| 香美町 | https://kami-open-data-map.pages.dev（予定） | kami-open-data-map（未作成） | **未公開**。同上 |
| 長崎県 | https://nagasaki-open-data-map.pages.dev（予定） | nagasaki-open-data-map（未作成） | **未公開**。同上 |
| 真岡市 | https://moka-open-data-map.pages.dev（予定） | moka-open-data-map（未作成） | **未公開**。同上 |
| 目黒区 | https://meguro-open-data-map.pages.dev（予定） | meguro-open-data-map（未作成） | **未公開**。同上 |
| 広川町 | https://hirokawa-open-data-map.pages.dev（予定） | hirokawa-open-data-map（未作成） | **未公開**。同上 |
| 四日市市 | https://yokkaichi-open-data-map.pages.dev（予定） | yokkaichi-open-data-map（未作成） | **未公開**。同上 |
| 和歌山市 | https://wakayamashi-open-data-map.pages.dev（予定） | wakayamashi-open-data-map（未作成） | **未公開**。同上（和歌山県版wakayamaと区別） |
| 古賀市 | https://koga-open-data-map.pages.dev（予定） | koga-open-data-map（未作成） | **未公開**。同上 |
| 厚木市 | https://atsugi-open-data-map.pages.dev（予定） | atsugi-open-data-map（未作成） | **未公開**。同上 |
| 南九州市 | https://minamikyushu-open-data-map.pages.dev（予定） | minamikyushu-open-data-map（未作成） | **未公開**。同上 |
| 北九州市 | https://kitakyushu-open-data-map.pages.dev（予定） | kitakyushu-open-data-map（未作成） | **未公開**。同上 |
| 京都府 | https://kyoto-open-data-map.pages.dev（予定） | kyoto-open-data-map（未作成） | **未公開**。同上 |
| 姫路市 | https://himeji-open-data-map.pages.dev | himeji-open-data-map | 公開中。**hubには載せない**（伊藤さん指示）。共通化版は生成済みだが未再公開。公開版は伊藤さんがGoogle Driveに置いたZIP_8由来で、GPL-3.0 LICENSE・連絡先・「このサイトについて」文面入り。ダッシュボード https://himeji-open-data-map.pages.dev/himeji-dashboard.html あり |
| 相生市 | （未公開） | （未作成） | 公開準備版ZIPあり（`~/workspace/proactivity/aioi-open-data-map-pages.zip`、姫路版UI反映、実ブラウザ未確認、スマホ圧縮未適用）。2026-12-15朝に伊藤さんが「公開はあとで」と判断。**伊藤さんが言い出すまで公開しない・蒸し返さない。hubにも載せない** |

各マップサイトには地図ページ（index.html）とカタログページ（catalog.html、全データセット一覧）がある。hubのカードには「マップを開く」「カタログを開く」の2ボタンがあり、カタログは各サイトの catalog.html へつながる（外部の公式カタログではない）。

### 直近の状態（2026-12-15夜）

- 8サイト＋hubは2026-12-15 22:57〜23:00に公開した版が本番（カタログ階層は旧ルール「子8以下」版）。
- その後、カタログ階層を新ルール（§8参照）に作り直し、全9サイトのZIPを再生成済み（23:08頃、さらに伊藤さんの判断5件を反映して23:15頃に再生成。hubは変更なし）。さらに23:20頃、8サイトにGAタグ（G-EGFEFVFK9Y）を付けてZIP再生成済み。23:24頃、リソースの最小単位の定義を修正（別データを形式でまとめない。§8参照）して全9サイトZIP再生成済み。23:57頃、カタログにCSV/PDFプレビュー（モーダル）を追加。2026-12-16 04:45頃、伊藤さん指示でリソース行に「ダウンロード」ボタンを常置し、プレビューはモーダルではなく別ページ（preview.html、新規タブ）に変更。プレビュー対象はPDF・CSV/TSV・画像（JPEG/PNG/GIF/WEBP/SVG）・GeoJSON/JSON・TXT・KML/GML/XML・HTMLで、XLS/XLSX/ZIP等はプレビューボタンなし。全9サイトZIP再生成済み（未公開。公開時は8サイト、姫路は生成のみ）。**新ルール＋GA版の公開状況は公開作業側の報告で確認すること**。公開前に必ず伊藤さんに確認すること。
- 真鶴町版のCSV属性差し替え廃止（文字化けのまま表示）は2026-12-15 21:49に真鶴町版のみ再公開済み。共通app.jsからCSV差し替え処理を削除したため他サイトのZIPも再生成されたが、他サイトの公開版app.jsは削除前のまま。次回公開時に揃う。

---

## 2. 設計方針（伊藤さんの方針。崩さないこと）

- **データは複製・保存しない。** 地図データは表示のたびに自治体カタログからGeoJSONを直接取得する（CORSが無い自治体は同一オリジンの中継 `_worker.js` 経由）。ダウンロードも公開先データそのもの。こちらが持つのはUIとメタデータ（データセット一覧・設定・分類ルール）だけ。サイト側の更新はメタデータのみでよい、というスタンスを崩さない。
- **労働寄生型で楽に社会貢献。** 自治体がオープンデータを公開するほど、AIが公開データのメタデータを取得するだけでポータルが充実していく形を目指す。ただしUIには妥協しない。
- **公開型GIS＋カタログ一体型。** カタログサイトにはGISがなく、公開型GISにはカタログがない。その両方を一体にするのが差別化点（リアルタイム参照＋複製なし＋その場でGeoJSONダウンロードの組み合わせは他に見つかっていない）。
- **将来構想（未実装）：スタイル共有。** ゆくゆくはQGISのように細かくスタイル・ラベルを設定できるようにし、伊藤さんは設定機能と図式（スタイルの器）を提供するだけ。利用者がスタイルを作成・アップロードし、他の利用者も見られる形にしたい。保存先（Cloudflare KV/D1等）と悪用対策が論点。
- 個人運営・非公式・自治体と無関係であることを各サイトに明記する。ライセンス詳細はサイトに書かず「詳細」ボタンで公式カタログへ案内する。
- ライセンス：GPL-3.0（common/LICENSE）。連絡先 chaton.rw@gmail.com。

---

## 3. ディレクトリ構成

```
~/workspace/himeji-webgis/
├── HANDOVER.md            … このファイル
├── build.py               … 生成スクリプト
├── common/                … 共通コア（ここを直せば全サイトに効く）
│   ├── app.js             … 地図ページの共通プログラム
│   ├── style.css
│   ├── index.template.html
│   ├── catalog.template.html / catalog.js / catalog.css … カタログページ
│   ├── preview.template.html / preview.js … ファイルプレビューページ（別ページ）
│   ├── worker.template.js … 中継（_worker.js）のテンプレート
│   ├── README.template.md
│   └── LICENSE
├── sites/<key>/           … サイトごとの差分だけ
│   ├── site.json          … タイトル・文面・初期表示・カタログAPI/中継先・GA・特殊処理オプション
│   ├── config.js          … データセット一覧（window.DATASET_CONFIG、メタデータの実体）
│   └── extra/             … サイト固有ファイル（姫路の himeji-dashboard.html）
├── site-<key>/            … 生成物（直接編集しない）
├── site-hub/              … hub（共通化対象外の独立構成。app.jsのSITES配列でカード管理）
├── <key>-open-data-map.zip … 各サイトのデプロイ用ZIP（生成物）
├── open-data-map-hub.zip  … hubのデプロイ用ZIP（手動再生成）
├── from-drive/            … 姫路のZIP（himeji-deploy.zip が生成先、himeji_zip_8.zip は伊藤さんの版）
├── 要件定義書*.md          … サイトごとの要件メモ
├── カタログ階層ルール.md    … カタログ階層の共通ルール（最新）
├── README-共通化.md        … 共通化のメモ
└── work-*/                … 測定・検証用データ（work-catalog/test-catalog.mjs 等）
```

サイトキー（build.pyのSITES）：himeji, oita, minato, manazuru, chino, takamatsu, wakayama, sasebo, tamana, taketa, uki, iizuka, toyonaka, toyooka, fukusaki, matsubara, fukuoka, kagoshima, kami, nagasaki, moka, meguro, hirokawa, yokkaichi, wakayamashi, koga, atsugi, minamikyushu, kitakyushu, kyoto

### config.js（メタデータ）の持ち方

自治体ごとに1ファイル。データセットごとに、グループ（防災・安全等）、ラベルに使う属性名、色分け・絞り込みに使う属性名（category、nullは単色）、基本色、リソースのID・ファイル名・サイズ・実URL、特殊処理フラグを持つ。実行時はカタログAPIで最新URLを確認してからGeoJSONを取得する。地図データ自体は含まない。

特殊処理オプション：
- config.js側：`latestGeoJson`（月次最新リソース差し替え、港区）、`popupHide`（ポップアップで隠す属性、玉名市ほか。茅野市は2026-12-16に削除し文字化けのまま表示）
- site.jsonの `app`：`useProxy`（中継の有無）、`catalogFq`（地図対象の絞り込み）／`catalogAllFq`（カタログ全件の絞り込み）／`orgPrefix`（姫路）、`keepConfigSize`（港区・高松）、`sortByConfigOrder`（茅野市）、`excludeInvalidCoords`（姫路はfalse）、`bigWarn`／`hugeWarn`（サイズ警告しきい値）、`groupOrder`、`center`／`zoom`
- site.jsonの `worker`：`apiHost`／`dataHost`／`userAgent`（中継の許可先）。中継のデータ許可ホストは既定で dataHost＋apiHostのホスト部分（`worker.dataHosts` で明示も可）。build.pyが `_worker.js` と SITE_CONFIG.dataHosts の両方に展開する（例：和歌山は wakayamaken.geocloud.jp と data.bodik.jp の両方。CSVの大半はBODIK側にあるため）。workerが無いサイト（姫路）は中継なし
- site.jsonの `portalUrl`：あるサイトだけカタログページに「ポータルに戻る」を表示（姫路には無い）
- site.jsonの `ga`：GA測定ID（姫路は G-EC106H4J0G、他8サイトは hubと同じ G-EGFEFVFK9Y。hubはsite-hub/index.htmlに直接記載）。build.pyが共通テンプレートの `{{gaTag}}` に展開し、地図・カタログ両ページに入る

---

## 4. ビルド・検証手順

```bash
cd ~/workspace/himeji-webgis
python3 build.py          # 全9サイト生成（site-*/ とZIP）
python3 build.py oita     # 1サイトだけ
```

- 生成物 `site-*/` とZIPは直接編集しない。共通の修正は `common/`、サイト固有は `sites/<key>/` を編集して再生成する。
- hubはbuild.py対象外。`site-hub/` を直接編集し、ZIP（open-data-map-hub.zip、5ファイル最上位）を手動で再生成する。カード追加は `site-hub/app.js` のSITES配列に1件追加。
- 検証の型：
  1. `node --check` で全サイトの app.js / config.js / catalog.js / preview.js / _worker.js、hub app.js の構文確認
  2. jsdomテスト（Leafletモック＋実カタログAPI/GeoJSONで一覧件数・表示動作・階層・検索等を確認。既存例：`work-catalog/test-catalog.mjs`。カタログのテストでは catalog.html 内の `window.SITE_CONFIG`（orgName等）を読み込んでから catalog.js を実行すること。読み込まないと自治体名の正規化が効かず実サイトと結果がずれる）
  3. build.py再実行でZIP内容が同一になること（冪等性）
  4. 公開後は実ブラウザで目視確認（一覧件数、データセット表示、カタログ階層、背景地図の切替）。**タイルがHTTP 200を返すことやコードを変えたことだけで「表示できた」と言わない。実際に切り替えて目で見ること**（過去にOSM表示で確認不足の失敗あり）
- スマホ実機の見え方は伊藤さんの確認待ちの項目がある（§10）。見た目の良し悪しは渡す前に優れた事例と比べて自分で判断する。

---

## 5. 公開手順（Cloudflare Pages）

**最重要：公開（デプロイ）は毎回事前に伊藤さんに確認を取ること。小さな修正でも勝手に公開しない。** 1回の承認は次の公開には使えない。「公開はあとで」と言われたものはそのまま置く。

- アカウント：chaton.rw@gmail.com（無料プラン、カード登録なし。2026-12-14作成）。有料アップグレードやカード登録はしない。
- 方式：direct upload。ダッシュボード（https://dash.cloudflare.com）にログイン → Workers & Pages → 対象プロジェクト → Create deployment からZIPをアップロードしProductionデプロイ。
- ログインは保存済みログインを使うが、**メール確認コード（2段階認証）を求められる場合がある**。コードは chaton.rw@gmail.com 宛てに送られ、AIからはそのメールボックスを見られないため、伊藤さんにコードを聞く必要がある。
- メールアドレスの確認（verification）完了は未確認だが、Pagesデプロイは問題なく動いている。支障が出たときだけ話題にする。
- 公開後は公開URLを開いて確認し、結果を伊藤さんに報告する（URL、確認した件数・表示内容）。
- ZIPはファイルが最上位に並ぶ形（フォルダで包まない）。各サイト12ファイル（index.html, app.js, config.js, style.css, LICENSE, catalog.html, catalog.js, catalog.css, preview.html, preview.js, _worker.js, README.md）。姫路は中継なしで11ファイル＋ダッシュボード。hubは5ファイル。

---

## 6. 各自治体のデータ源と特殊事情

共通：地図対象は「1データセット＝最新GeoJSONのみ」。テーマ分割データセットはテーマごとに最新版。月次部分リストは除外して全件版を使う。地図データが無いデータセットは地図一覧に出さない（カタログページには全件出る）。

| 自治体 | カタログ | 組織コード等 | 中継 | 地図対象 | カタログ全件 | 特殊事情 |
|---|---|---|---|---|---|---|
| 姫路市 | https://city.himeji.gkan.jp/ （CKAN API: /gkan/api/3/action/、CORS `*`） | orgPrefix `himeji-`、catalogAllFq `organization:himeji*` | 不要（直接取得） | 32件/51リソース/4,916地物 | 87件 | CC BY 4.0（公園のみCC BY-SA）。GA G-EC106H4J0G。ダッシュボードあり。サイズ警告は20MB/100MBと緩め。公開版は伊藤さんのZIP_8由来で、共通化版は未再公開 |
| 大分県 | BODIK https://data.bodik.jp | 組織 440001 | 要（data.bodik.jp限定） | GeoJSON 26件 | 425件 | 食品営業許可施設は全件版のみ（約25MB/12,972件）、介護保険指定事業所 約17MB/8,065件。座標なしレコードが多い（公共施設710件等） |
| 港区 | 東京都 https://catalog.data.metro.tokyo.lg.jp | 組織 t131032 | 要（catalog.data.metro.tokyo.lg.jp＋opendata.city.minato.tokyo.jp） | 17件（GeoJSON 18件中、港区観光情報は403/非公開のため除外）/43リソース/約5,992地物、全て点 | 268件 | 月次更新データセットは `latestGeoJson` で最新に差し替え。内容が古い（2020〜2021年）データも混在。CC BY 4.0 |
| 真鶴町 | BODIK | 組織 143839 | 要（data.bodik.jp限定） | GeoJSON 20件全件 | 143件 | **GeoJSON 20件中16件で属性が文字化けしたまま公開されている**（Shift_JIS→UTF-8変換失敗で置換文字U+FFFDが焼き込み済み、復元不可。CSVは正常）。伊藤さん指示でCSV差し替えはせず文字化けのまま表示する。属性名自体が文字化けしたデータセットはlabel/categoryをnullにし単色表示。2026-12-15に真鶴町政策推進課へ問い合わせ文の下書きを作成し伊藤さんが送信予定。返信メール監視中（12時間ごと確認、2027-01-15まで無ければ1回報告）。公式カタログは真鶴町オープンデータ図書館 https://opendata.manazuru.kanagawa.jp/ 、問い合わせフォーム https://www.town.manazuru.kanagawa.jp/cgi-bin/inquiry.php/14 |
| 茅野市 | BODIK | 組織 202142 | 要 | GeoJSON 17件全件 | 36件 | ハザードマップ中心（洪水・浸水9/土砂5/液状化1/避難場所1/行政区域1）。雨水出水 約20.5MB/59,563ポリゴン。土砂5件（kasyoName）・避難場所（name/add）は元データ自体が文字化け。2026-12-16伊藤さん判断で真鶴町版と同じく文字化けしたまま表示に変更（popupHide削除、ZIP再生成済み・公開バッチ待ち）。「公式の防災情報ではありません」と明記 |
| 高松市 | 高松市CKAN https://opendata.smartcity-takamatsu.jp/ckan/ | 組織 takamatsu | 要（API: opendata.smartcity-takamatsu.jp/ckan、データ: opendata.takamatsu-fact.com） | GeoJSON 78件、全て点 | 111件 | リソース実体はGitHub配信（opendata.takamatsu-fact.com、CORS `*`）だが、カタログはCKANを使う（伊藤さん指示）。GitHub側にあってCKANに無い5件（常設土のう作製場所、交流センター、柔道整復師施術所、助産所、歯科技工所）は除外。CC BY |
| 和歌山県 | BODIK | 組織 300004 | 要（API: data.bodik.jp、データ: wakayamaken.geocloud.jp） | GeoJSON 10件/61リソース | 108件 | データ実体は wakayamaken.geocloud.jp で、非ブラウザUser-Agentを403で弾く。中継のuserAgentをMozilla互換にしてある（site.jsonのworker.userAgent）。最大ポリゴン約11.3MB。CC BY 4.0 |
| 佐世保市 | BODIK | 組織 422029 | 要 | GeoJSON 8件 | 111件 | CC BY / CC BY 4.0混在 |
| 玉名市 | BODIK | 組織 432067 | 要 | GeoJSON 10件 | 29件 | CC BY 4.0。最新更新2026-12-14 |

BODIK系の公式カタログ組織ページ（全件一覧）は `https://data.bodik.jp/organization/<組織コード>`。`odcs.bodik.jp/<コード>/` は新着10件のみのポータルトップなので全件一覧には使わない。港区は `https://catalog.data.metro.tokyo.lg.jp/organization/t131032`、高松は `https://opendata.smartcity-takamatsu.jp/ckan/organization/takamatsu`。

### 自治体追加の候補状況（2026-12-16再確認）

- BODIKは385組織/約18,800データセット、GeoJSON保有473件。GeoJSON 10件以上の組織は5つだけ（大分26・真鶴20・茅野17・和歌山10・玉名10）で全て公開済み。2026-12-16に伊藤さん指示（「トークン切れるまで、他の自治体のオープンデータを取り込んで」）で次点5自治体を追加しZIP生成まで完了（未公開）：竹田市442089（GeoJSON 6件/全42件、街区別人口データマップ【国勢調査】のみ。H12・H7版はBOM付き）、宇城市432130（5件/全27件、行政区・町別人口、用途地域、都市計画区域）、飯塚市402052（4件/全49件、都市計画区域・都市機能誘導区域・居住誘導区域・塗分け用ポリゴン）、豊中市272035（4件/全55件、自治会エリア・投票区・小中学校区）、豊岡市282090（3件/全36件、小中学校区（GeoJSON 2リソース）・行政区・塗分け用ポリゴン）。いずれもポリゴン境界データ中心、CC BY 4.0、BODIK中継要、GAはG-EGFEFVFK9Y。hubカード追加済み（hub ZIP再生成済み）。公開時は新規Pagesプロジェクト5件作成＋hub再公開、公開前に伊藤さん確認。実測データは work-add/（survey.py、gen.py、test-new.mjs、各自治体JSON）。
- 2026-12-16にさらに16自治体を追加しZIP生成まで完了（未公開）：福崎町284432（GeoJSON 3件/全11件、小地域人口・洪水浸水想定）、松原市272175（3件/全11件、人口ポリゴン）、福岡県400009（3件/全1007件、市町村別・15圏域ポリゴン）、鹿児島県460001（2件/全597件、市町村ポリゴン約15MB・用途地域テスト）、香美町285854（2件/全12件、洪水浸水想定）、長崎県420000（2件/全202件、森林計画図は市町別23リソースで1ファイル最大約76MB・サイズ警告対象、市町村ポリゴン約32MB）、真岡市092096（2件/全133件、都市機能誘導区域）、目黒区131105（2件/全174件、人口ポリゴン。BODIK経由）、広川町405442（2件/全2件。ただし避難場所・避難所データの「GeoJSON」は実体がExcel（xlsx）で表示不可のため地図対象は塗分けポリゴン1件のみ）、四日市市242021（2件/全116件。地区界のNAME属性は文字化け焼き込みのためlabelなし）、和歌山市302015（2件/全45件、42地区概略ポリゴン。Public Data License 1.0）、古賀市402231（2件/全10件、ゆれやすさマップ約5.7MB）、厚木市142123（2件/全196件。公共基準点等視通状況は平面直角座標系EPSG:6677で緯度経度でないため地図対象外、塗分けポリゴン1件のみ）、南九州市462233（2件/全15件、市道一覧）、北九州市401005（2件/全721件、小地域境界データ）、京都府260002（2件/全509件、市町村ポリゴン2件は同一内容）。いずれもCC BY 4.0中心、BODIK中継要、GAはG-EGFEFVFK9Y。hubカード追加済み（計29件、hub ZIP再生成済み・未公開）。公開時は新規Pagesプロジェクト16件作成＋hub再公開、公開前に伊藤さん確認。実測データは work-add2/（facet.py、survey.py、survey2.py、gen.py、test-new.mjs、各自治体JSON）。
- 次候補：GeoJSON 2件の自治体は上記でほぼ取り込み済み（残りは福岡都市圏fukuoka-toshiken 3件・西九州させぼ広域都市圏・沖縄DPF・久留米広域連携中枢都市圏などの広域組織と、九州先端科学技術研究所isit 7件など自治体でない組織）。次はGeoJSON 1件の自治体が約300組織ある（2026-12-16実測、facet.pyで再確認可能）。1件のみの多くは塗分け用ポリゴンだけなので、取り込む価値は伊藤さん判断。
- 東京都カタログのGeoJSONは計35件（港区18・品川15は古い・目黒2）。政令市は貧弱（横浜・名古屋はGeoJSON 0、福岡1、北九州2）。
- 未検証：山口県（接続失敗）、いくつかの県CKAN（404/到達不可）。
- 新規自治体の追加は伊藤さんが求めたときだけ行う。追加時は要件確認→カタログ実測（件数・サイズ・CORS・Range対応）→config生成→検証→**公開前に確認**、の順。config生成の自動化（メタデータ取得→分類→設定生成）が次のレバーと伊藤さんに伝えてある。

---

## 7. UIルール（全サイト共通、伊藤さんの指定）

- タブ名称は「データセット」「レイヤ」。「凡例」とは言わない。レイヤ除去は「削除」表記（「外す」と言わない）。
- データセット名の左に小さな「表示」ボタン。押すとレイヤに追加され「表示中」に切り替わる。
- 目のマーク（表示/非表示トグル）はレイヤ欄だけ。データセット一覧には出さない。
- 小さな「詳細」ボタン（公式カタログのデータセットページを新規タブ）と「ダウンロード」ボタン（表示中データをGeoJSON保存、属性絞り込み適用後。**CSVは提供しない**）。
- カテゴリでグループ分け。表示中レイヤのチップ表示。レイヤ欄で属性絞り込み。URLハッシュで状態共有。
- 個人運営・非公式・自治体と無関係であることを目立つ位置に明記。検索欄直下に長い説明は置かず「このサイトについて」に置く。**座標なしデータの説明は「このサイトについて」に書かない**（伊藤さんが「説明が不要」と判断し削除済み。再追加しない）。
- スマホ：下部シート方式（全開78dvh／半分30dvh初期／収納64px）、ヘッダー約70px、ボタン30〜36px。地図を大きく見やすくし、文字に対してボタンの高さを高くしすぎないこと（伊藤さんの指摘事項）。
- 背景地図：地理院地図（標準・淡色・写真）＋OpenStreetMap公式タイル（tile.openstreetmap.org）。**CARTOタイルは使わない**（APIキー必須化で「API KEY REQUIRED」透かしタイルがHTTP 200で返る。200＝正常タイルではない）。
- 大容量ファイル：クラスタリング表示＋サイズ警告（通常5MBで確認/20MBで強警告、姫路は20MB/100MB）。座標なし・異常座標のレコードは除外し、除外件数をレイヤ欄に表示する。文字コード判定（Shift_JIS/BOM）は共通app.jsで対応済み。
- カタログページ：全データセットをリアルタイム取得して階層表示（§8）。キーワード検索・形式フィルタ・並び替え（更新日/名前/ファイル数）・30件ずつの遅延表示。データセットを押すと説明＋リソース一覧（形式バッジ、サイズ、更新日）が開く。各リソース行には「ダウンロード」ボタンが常にある（中継対象ホストは `/proxy/data?download=1&url=...` 経由で Content-Disposition: attachment を付け保存させる。それ以外は公開先URLへ直接リンク）。プレビュー可能な形式（PDF・CSV/TSV・画像・GeoJSON/JSON・TXT・KML/GML/XML・HTML）には「プレビュー」ボタンもあり、別ページ preview.html（新規タブ、URLパラメータで url/kind/name/dataset を渡す）で中身を確認できる。XLS/XLSX/ZIP等はプレビューボタンなし。プレビューページには「カタログに戻る」「マップに進む」「ポータルに戻る」（姫路はポータル非表示）、「ダウンロード」「公開先で開く」があり、GAタグ入り。PDF/HTMLはiframe埋め込み（HTMLはsandbox付き。中継対象ホストは中継経由でX-Frame-Optionsを外す）、画像はimg表示、CSVはRangeで先頭512KBだけ取得しUTF-8/Shift_JIS判定して100行ずつ表表示、GeoJSON/JSON/TXT等は先頭512KBをテキスト表示（JSONは整形を試みる）。中継対象外ホストのファイル（例：高松のgithub.com上のPDF2件、和歌山の県サイトPDF等）は直接参照になり、埋め込み不可・CORS不可の場合はリンク案内に落ちる。公式カタログへのリンクも置く。
- GA（Googleアナリティクス）：hubと8サイト（大分・港区・真鶴・茅野・高松・和歌山・佐世保・玉名）は同じプロパティ G-EGFEFVFK9Y（2026-12-15夜に伊藤さん指示で「hubだけ」から変更。サイト別はホスト名で判別）。地図・カタログ両ページにタグ入り。姫路版のみ従来どおり別プロパティ G-EC106H4J0G。

---

## 8. カタログ階層ルール（概要）

詳細は `カタログ階層ルール.md`（最新版）を参照。実装は `common/catalog.js`、判定は表示時にブラウザ側で行い、こちらで持つのはルール（メタデータ）だけ。

- 階層は意味のある段だけ：**分野 → シリーズ → データセット → データ形式**。子数の上限は設けない（「子8以下」の強制分割は無理な分け方が頻発したため2026-12-15に廃止）。
- 分野：統一11分類（防災・安全／健康・福祉／子育て・教育／交通／観光・文化／自然・環境／まちづくり・土地／産業・経済／人口・統計／施設・行政／その他）、常時表示。タイトル×3・タグ×2・説明×1のキーワードスコアで内容判定。CKANグループは人の設定で誤りがあるため参考票+2のみ。汎用語（施設・届出・調査・統計等）は弱く、内容語を強く数える。「その他」は無信号時のみ。
- シリーズ（意味がある場合だけ、1件だけのものは束ねない）：
  - 刊行物：統計年鑑等の章・版をまとめる（表記ゆれ・誤記も吸収）。**統計年鑑は章の内容で分野に散らさず刊行物として束ねる**（伊藤さん決定）。分野は刊行物名の内容で決める（**交通統計年鑑は交通**、自治体の統計年鑑は人口・統計。伊藤さん決定）
  - 調査刊行物：世論調査・基礎調査は刊行物的に束ねる（**世論調査はテーマ別・回別を1シリーズに**。伊藤さん決定。港区民世論調査51件、港区保健福祉基礎調査55件）
  - 規格・共通接尾辞：GTFSデータ等。**GTFSは規格なのでシリーズとしてよい**（伊藤さん決定）
  - 正規化名一致：タイトルから時間（年号・年度・年月・第○回）・地区・年代を除いた名前が一致するもの。月報/年報・章名・事業者名など区別が意味を持つものは取り除かない
  - 接頭辞一致：「○○・△△」「○○（△△）」の○○が共通する3件以上
  - 束ね漏れは正規化で吸収する（**伊藤さん決定**。判定キーのみ、表示名は元の表記を保つ）：自治体名の有無（新規学卒者実態調査8件）、接尾辞「一覧」の有無（介護保険指定事業所44件）、「確定値／確報値」等の表記違い（熱中症6件）
  - **シリーズが作れない自治体（真鶴・高松・姫路・玉名）は無理に束ねない**（伊藤さん決定）
  - 総合計画・暮らしの便利帳は内容で判断し、共通ルールのキーワードで施設・行政に入れる（伊藤さん決定。「その他」は全サイト0件）
- リソースの最小単位＝同じデータを示す別ファイル形式の集まり（伊藤さん指摘2026-12-15）。別データのPDF等を形式で1グループにまとめない。形式フィルタは検索条件であり表示グループ化とは別。系列データが1データセット内にある場合はファイル単位で並べ、多い場合のみ年で分ける（年→ファイル）。同じデータ判定は拡張子・形式名を除いた名前一致。
- 件数対策は階層分割ではなく探し方で担保：検索・形式フィルタ（中は階層横断フラット表示）、並び替え、30件ずつの遅延表示。
- 分野判定の誤りは共通ルール（キーワード調整）で直す。自治体別overridesには頼らない（伊藤さん決定「共通ルールに則って」）。
- 実測（2026-12-15、判断5件反映後）：大分425件→156項目（大分県統計年鑑100件・交通統計年鑑8件・GTFS 11件が各1シリーズ）、港区268→119、真鶴143→143（シリーズ0）、茅野36→20、高松111→111、和歌山108→83、佐世保111→103、玉名29→29、姫路87→87。「その他」は全サイト0件。

### 未決・不明点

- 広報誌の扱い：和歌山県「県民の友」は（お知らせ）11件・（催し）11件の2シリーズのまま。刊行物として1つに束ねるかは未決（現状維持）。
- 規格シリーズの範囲：GTFSが1件だけの自治体はシリーズ化しない。PLATEAU等を対象に加えるかは未決。
- リソース数が極端に多いデータセット（例：大分「毎月勤労統計調査（月報）」462ファイル）は年で分けても多く残る。
- 判断に迷う点が出たら、無理に決めず具体例とともに伊藤さんへ報告して判断を仰ぐ。

---

## 9. 禁止事項・注意

- **公開前に必ず伊藤さんに確認する。勝手に公開しない。** 小さな修正でも同様。
- **データの複製・保存をしない。** 公開先を直接参照する。文字化け等の元データの問題をこちらで直して見せない（CSV差し替えは廃止済み。再導入しない）。
- **CARTOタイルを使わない。** OSMは公式タイルのみ。
- 生成物（site-*/、ZIP）を直接編集しない。common/ か sites/ を直して build.py で再生成する。
- 姫路・相生をhubに載せない。相生は伊藤さんが言い出すまで公開しない。
- ダウンロードにCSVを提供しない（GeoJSONのみ）。
- 「このサイトについて」に座標なしデータの説明を書かない。
- パスワード等の秘密情報をこのファイルやコードに書かない。Cloudflareの確認コードは伊藤さんに聞く。
- 有料プランへのアップグレード・カード登録をしない。
- 伊藤さんの文面・仕様の決定を後から蒸し返して直し直さない。説明は核心を最初から平易に述べ、不要な説明は足さない。

---

## 10. 既存ドキュメントへの参照

- `~/workspace/himeji-webgis/要件定義書*.md` … サイトごとの要件メモ（姫路・大分・港区・真鶴・茅野・高松・和歌山・佐世保・玉名・hub。`要件定義書.md` は相生・姫路初期のもの）
- `~/workspace/himeji-webgis/カタログ階層ルール.md` … カタログ階層の共通ルール（最新）
- `~/workspace/himeji-webgis/カタログ階層ルール-大分試作.md` … 大分425件での試作と弱点分析
- `~/workspace/himeji-webgis/README-共通化.md` … 共通化構成と修正手順
- `~/memory/topics/open-data-maps.md` … 運用メモ（相生・姫路・大分中心、一部古い場合あり。このHANDOVER.mdを優先）
- `~/workspace/custom-skills/open_data_map_building/SKILL.md` … 作業スキル（要件確認、事前実測、目視検証、公開前確認の手順）

## 11. 未対応・確認待ち

- カタログ階層新ルール＋GA＋最小単位修正＋ダウンロードボタン／別ページプレビュー版ZIP（2026-12-16 04:45頃生成）の公開。公開時は8サイト。hubは変更なし。姫路は含めない。公開前に伊藤さんに確認すること。
- 姫路版の共通化版再公開（未実施。伊藤さんの確認待ち）。あわせてスマホ圧縮・OSM表示の実機確認も伊藤さんの返事待ち。
- 相生市版の公開（「公開はあとで」のまま。スマホ圧縮を適用してから）。
- 真鶴町からの文字化け問い合わせ返信待ち（監視中）。
- Cloudflareアカウントのメール確認完了は未確認（支障なし）。
- スタイル共有の将来構想（未着手）。
- 新規21自治体（竹田・宇城・飯塚・豊中・豊岡＋福崎・松原・福岡県・鹿児島県・香美・長崎県・真岡・目黒・広川・四日市・和歌山市・古賀・厚木・南九州・北九州・京都府）の公開（2026-12-16 ZIP生成済み・未公開。新規Pagesプロジェクト作成＋hub再公開（カード29件）が必要。公開前に伊藤さんに確認すること）。

---

## 12. GitHubバックアップ（2026-12-16 伊藤さん決定）

- 公開はCloudflare Pagesのまま。GitHubにはバックアップとしてソースを置く（GitHub Pagesへの移行はしない。中継 `_worker.js` が無いとCORS未開放カタログからデータが取れないため）
- hub＋全サイトで1つのWebサイトとして、リポジトリは1つにまとめる。トップページはhub。姫路・相生も公開リポジトリで問題なし（伊藤さん確認済み）
- GA測定IDは既存のまま使い回す
- バックアップ用に整理したローカルコピー： `~/workspace/machi-geo-portal-backup/`（common/、sites/、build.py、site-hub/、aioi/、docs/、HANDOVER.md、README.md、LICENSE、.gitignore）。生成物（site-*/、ZIP、work-*/）は含めない
- 秘密情報チェック済み（2026-12-16）：パスワード・トークン類なし。連絡先 chaton.rw@gmail.com は公開済みのため可。要件定義書-姫路市版.md にあった個人メールはバックアップ側のみ chaton.rw@gmail.com に置換済み（原本は未変更）
- 大きな変更をしたらバックアップ側も更新すること
