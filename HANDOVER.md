# まちジオポータル／オープンデータマップ 引き継ぎ

最終更新：2026-12-16 18:20 JST

**このファイルは常に最新版を保つこと。** サイトの保守・修正・公開・自治体追加などの作業をしたら、作業の最後に必ずこの HANDOVER.md を更新すること（最終更新日時、公開状況、変更点、未決事項）。別のAIが文脈ゼロでこのファイルだけ読んで作業を続けられる状態を維持する。

オーナー：伊藤玲さん。連絡先としてサイトに掲載しているのは chaton.rw@gmail.com。
作業ディレクトリ：`~/workspace/himeji-webgis/`

---

## 1. サイト一覧と公開状況

すべて Cloudflare Pages（direct upload方式、Git連携なし）。プロジェクト名はサブドメインと同名。

| サイト | URL | Pagesプロジェクト | 公開状況 |
|---|---|---|---|
| まちジオポータル（hub） | https://open-data-map-hub.pages.dev | open-data-map-hub | 公開中。カード381件（統合版。§13参照）。64自治体追加版は2026-12-16 13:26公開済み（デプロイ 082ba1a7）。BODIK全自治体333件版は2026-12-16 15:04頃公開済み（デプロイ 1a5718a7）。**381自治体版（GeoJSONなし46＋播磨町・高砂市追加、FGB/SHP対応、FGB/SHPプレビュー対応、CSV座標自動判別・地図表示対応、hubトップの都道府県グループ階層表示・市町村コード順・都道府県≫市町村フィルタ対応、カタログのフィルタ階層維持・左バー［データ形式→更新時期→大項目］対応、新着バッジ・色の点の仕様変更対応）は2026-12-16 18:13に公開済み**（デプロイ ebbdaf89、ZIP machi-geo-portal-unified.zip 4,961ファイル・43,636,444バイト）。公開確認済み：トップ381件・都道府県グループ、播磨町マップ／カタログ、大分県カタログ左バー順［データ形式→更新時期→大項目］ |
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

### 直近の状態（2026-12-16 18:20時点）

- **正規の導線は統合版** https://open-data-map-hub.pages.dev/ （hubカード381自治体、各自治体は `/<key>/` 配下。§13）。2026-12-16 18:13に381自治体版を公開済み（デプロイ ebbdaf89、ZIP machi-geo-portal-unified.zip 4,961ファイル・43,636,444バイト。公開確認済み：トップ381件・都道府県グループ、播磨町マップ／カタログ、大分県カタログ左バー順）。2026-12-16朝に29自治体すべての地図・カタログ到達確認済み。同日、形式「その他」修正＋Excelプレビュー、続いて改良38件を統合版として公開済み。さらに同日12:46、プレビュー絞り込み・淡色標準・プレビュータブ/メタデータ/ホバー属性・新着表示・出典欄about・並び替え・左バー・リソースクリック=プレビュー等を統合版として公開済み（デプロイ be1bb278、open-data-map-hub のみ。姫路・大分など個別プロジェクトは未更新）。GitHubバックアップ（FrozenRay-2026/machi-geo-portal、全30自治体分）も同日完了。以下の表で「未公開」とある新規自治体は、個別Pagesプロジェクトが未作成という意味で、統合版配下では公開中（竹田〜香美の10件は個別プロジェクトも作成済み）。同日13:13、新着バッジ位置変更版を公開（デプロイ d513e7fb）。同日13:21、GeoJSON 1件・カタログ総数20件以上の64自治体を追加した統合版（93自治体、1,217ファイル、8,944,079バイト）のZIP生成完了、伊藤さん確認のうえ同日13:26に公開済み（デプロイ 082ba1a7。hub「全93件」表示と船橋市・福岡市のマップ／カタログ到達確認済み。§6参照）。GitHubバックアップへの64自治体分＋直近UI変更の反映は未実施。ローカル更新版 `~/workspace/machi-geo-portal-backup/`（230ファイル、sites 94件＝hub93＋姫路）は2026-12-16 13:35に準備済みで、そこから `python3 build.py unified` すると公開版と同一サイズ（1,217ファイル・8,944,079バイト）のZIPが再生成できることを確認済み。GitHubへのアップロードは伊藤さん確認後。残りは総数19件以下の240自治体の取り込み判断と真鶴町返信待ち。同日14:48、伊藤さん指示「BODIKの全自治体を追加」で残り240自治体（GeoJSON 1件・総数19件以下）を追加し、統合版333自治体（4,337ファイル、31,868,756バイト）のZIP生成完了。**未公開**（公開前に伊藤さん確認）。hubは初期60件＋「もっと表示」段階表示に変更。除外：GeoJSONなし自治体46件（名古屋市・大津市・熊本県など。地図データがないため入れていない）と非自治体8組織（九州先端科学技術研究所・福岡都市圏・西九州させぼ広域都市圏・沖縄DPF・久留米広域連携中枢都市圏・沖縄ITイノベーション戦略センター・北九州市IoT推進ラボ・気候変動情報ネットワークODCS）。追加240自治体は全件GeoJSON実測済み（取得可・地物あり・緯度経度・文字化けなし）で除外なし。GitHubバックアップへの240自治体分反映は未実施。同日15:10、伊藤さん指示「ジオジェイソンがないのも追加して、また、播磨、高砂も追加して FGB、SHPのファイル形式を用意して」を受け、(1) GeoJSONなしBODIK46自治体（名古屋市・大津市・熊本県など）を追加。うち大津市（SHAPE13データセット）・鹿児島市（SHP12）・熊本県（SHP2＋巨大な洪水/高潮浸水想定はkind:noneでメタデータのみ）は地図形式リソースを登録、残り43件は空configでカタログのみ（hub summaryに「地図データなし（カタログのみ）」表記、中心座標は国土地理院住所検索API）。(2) 播磨町（2データセット）・高砂市（21データセット、GeoJSON12件）を姫路圏域CKAN（city.himeji.gkan.jp、organization=test06/takasago、CORS *でuseProxy:false）から追加。(3) FGB/SHP対応をcommonに実装：マップ表示（flatgeobuf@3.37.1・shapefile@0.6.6＋jszip@3.10.1をCDN遅延読み込み、全体取得→GeoJSON変換、Shift_JIS文字コード対応、投影座標系はエラー案内）、カタログ形式判定・左バー形式フィルタ（その他に落とさない）、プレビューは解析形式としてメタデータ＋案内のみ（伊藤さんの既存方針どおり）。同日15:47、伊藤さん指摘「fgbはプレビューできますよね」を受け、FGBのみプレビュー対象に変更（カタログにプレビューボタン kind=fgb、プレビュー画面はGeoJSONと同じタブ表示［地図［背景切替・ホバー属性］／先頭地物の属性／文字列（変換後GeoJSON）／表／メタデータ］、変換はマップ表示と同じflatgeobuf@3.37.1 CDN遅延読み込み、8MB超は案内のみ。SHPは従来どおりプレビュー対象外）。実ファイル相生市urban_park.fgb（42件）＋実ライブラリでプレビュー表示確認済み。統合版ZIP再生成（4,961ファイル・38,567,493バイト）・**未公開**。テストwork-improve/test-fgb-shp.mjsは90合格に更新。実ファイル検証済み（相生市urban_park.fgb 42件、国土数値情報P20兵庫県SHP ZIP 4,172件）。合計381自治体。生成・実測はwork-add5/。GitHubバックアップへの反映は未実施。旧相生版site-aioi-v2/app.jsのflatgeobuf.geojson.deserialize呼び出しは3.37.1 UMD実体（flatgeobuf.deserialize）と合わず動かない可能性あり（未修正）。同日17:17、伊藤さん指示「CSVで座標付きデータもなかにはあります。座標と座標系を自動判別（手動でも設定可）して必要に応じて地図表示できるようにしたい。あと、shpもジップにまとめていれば参照できないですかね」を受け、(1) SHP（ZIP入り含む）もプレビュー対象に変更（カタログにプレビューボタン kind=shp、プレビュー画面はGeoJSON/FGBと同じタブ表示［地図［背景切替・ホバー属性］／先頭地物の属性／文字列（変換後GeoJSON）／表／メタデータ］、変換はマップ表示と同じshapefile@0.6.6＋jszip@3.10.1 CDN遅延読み込み、8MB超は案内のみ、投影座標系はエラー案内）。あわせてZIP内日本語ファイル名の文字化けで拡張子が壊れる実例（大津市SHAPE ZIP）に対応し、拡張子判定を文字化け形（非ASCII＋hp/bf等）でも拾うようマップ・プレビュー両方を修正。(2) CSV座標対応：プレビュー画面に「座標・地図表示」パネルを追加。列名（緯度/経度/北緯/東経/lat/lon/lng/latitude/longitude/縦座標/横座標、X/Y）と値の範囲（数値率8割以上、中央値）から座標列を自動判別し、座標系を推定する（緯度経度範囲→WGS84、東距10万〜90万×北距100万〜950万→UTM、絶対値100万超→Webメルカトル、絶対値35万以下→平面直角。X/Y表記は平面直角ならX=北・Y=東、UTM/メルカトル/緯度経度ならX=東・Y=北として値で割り当て。度分秒表記・全角数字対応。列名が無い場合は日本付近の緯度×経度の値の組を探す）。判別結果を表示し、縦列・横列・座標系・系（平面直角1〜19系）／帯（UTM51〜56帯）は手動変更可（系・帯の初期値はサイト中心座標から推定）。「地図表示」で背景切替・ホバー属性付きの点表示（上限1,000件、座標が読めない行は除外件数を表示）。変換はproj4js@2.11.0 CDN遅延読み込み（Webメルカトルは式で変換）。(3) マップ側もconfigに登録されたCSVリソースをレイヤ表示できるようにした（自動判別のみ。判別できないCSVはエラー案内でプレビュー画面の手動設定へ誘導。全CSVを自動で一覧に載せることはしない＝一覧のキュレーション維持）。about使用ライブラリにproj4js追加。検証：新規work-improve/test-csv-coord.mjs 31合格、test-fgb-shp.mjsを108合格に更新、既存テスト全合格（catalog162・preview46・fresh60・about12・sort16・sidebar23・resclick34・improve30・unified27）。実ファイル検証work-improve/verify-real-csv-shp.mjs 8合格（大津市SHAPE ZIP実ファイル136地物を実shapefile/JSZipで変換、BODIK座標付きCSV実ファイルをプレビュー地図表示、平面直角2系CSVを実proj4で元の緯度経度付近へ戻し変換。JSZip展開はjsdom環境で止まるため変換部はNode側実ライブラリで確認し、プレビューUIはモックテストで確認。実ブラウザ・実機の見た目は未確認）。統合版ZIP再生成（4,961ファイル・42,988,038バイト、381自治体）・**未公開**。GitHubバックアップへの反映は未実施。同日17:40、伊藤さん指示「トップページでは都道府県別のグループにまとめて階層構造で表示、並べ替えは原則市町村コード順、都道府県フィルタ≫市町村フィルタで探せるように」を受け、hubトップを変更：SITES各件に code（市町村コード6桁。BODIK組織コードから取得、BODIK外は港区131032・高松市372013・播磨町283827・高砂市282162を付与）を追加し、表示は都道府県グループ（見出しに件数、開閉可）の下に市町村コード順で階層表示（都道府県自体はxx000xで県内先頭）。フィルタは都道府県（件数付き）≫市町村の二段構成（県未選択時は市町村フィルタ無効、県を選ぶとその県の市町村をコード順に選択可、県変更で市町村リセット）。キーワード検索（コードでも検索可）・初期60件＋「もっと表示」段階表示と併用可。検証：新規work-improve/test-hub-group.mjs 26合格、work-unifiedを28合格に更新（京都府カード確認はフィルタ経由に変更）、既存テスト全合格。統合版ZIP再生成（4,961ファイル・42,991,105バイト、381自治体）・**未公開**。GitHubバックアップへの反映は未実施。同日17:44、伊藤さん指示「データカタログのページでは、データ形式を指定しても階層表示は階層表示のままにしてほしい。更新時期のフィルタはデータ形式の下で、その下に大項目のフィルタを用意して」を受け、カタログのフィルタ仕様を変更：(1) 形式・更新時期・大項目（分野）フィルタ中も階層表示（分野→シリーズ→データセット）のまま、該当しない枝を隠し、分野・シリーズ・全体の件数表示も絞り込み後の件数に合わせる（シリーズは残り1件でも束のまま）。フラット表示はキーワード検索中と一覧表示指定時のみ（従来どおり。検索時の扱いは変更なし）。(2) 左バーの並びはデータ形式→更新時期→大項目。更新時期セレクト（#catalogFresh）はツールバーから左バーへ移設し、見出しに選択中（1ヶ月以内等）を表示。大項目フィルタを新設（統一11分類の表示順、分野ごとに件数付き、複数選択可、「選択を解除」付き。判定は階層ノード単位の分野＝シリーズは束ねた分野で判定）。(3) URLクエリに field=（カンマ区切り複数）を追加し format/fresh と併用・popstate復元対応。スマホ（760px以下）は左バーの3セクションとも初期折りたたみ（選択中は開く）、PCは左バー自体がスクロール追従（max-height＋overflow）。ダークモードは既存変数で対応。検証：新規work-improve/test-catalog-filter.mjs 35合格、test-fresh.mjsを61合格・test-catalog.mjsの形式フィルタ期待値を階層維持に更新、既存テスト全合格（catalog162・improve30・preview46・fresh61・about12・sort16・sidebar23・resclick34・fgb-shp108・csv-coord31・hub-group26・unified28）。node --check（common＋生成物catalog.js）OK。統合版ZIP再生成（4,961ファイル・43,455,523バイト、381自治体。再生成でサイズ同一）・**未公開**。GitHubバックアップへの反映は未実施。実ブラウザ・実機での左バーの見た目は未確認。同日17:50、伊藤さん指示「新着は名称に空白空けて右。また、グループやシリーズには新着をつけませんが、リソースと最小単位（リソースの次）にはつけてください。バッチは名称のすぐ左で、グループやシリーズにつけてください。1ヶ月以内は赤、1年以内は黄色、3年以内は緑で、それ以降は灰色です」を受け、新着バッジと色の点の仕様を変更：(1) 色の点＝1ヶ月以内:赤／1年以内:黄／3年以内:緑／それ以降:灰（旧：1週間以内:赤／1ヶ月以内:橙／1年以内:緑／それ以前:灰）。点はグループ（分野）・シリーズ（年サブグループ含む）の名称のすぐ左にだけ付ける。マップ側はグループ見出しの名称のすぐ左。(2) 「新着」バッジは1ヶ月以内更新のときだけ、最小単位（データセット）とリソースの名称に空白（margin-left:.5em）を空けて右に付ける。グループ・シリーズには付けない。マップ側はデータセット・リソース行の名称の右。(3) 凡例文言・色を更新（ダークモードは赤#ff6b6b／黄#ffd43b／緑#69db7c／灰#868e96）。判定は従来どおりリソース更新日時（グループ・シリーズ・データセットは配下最新）。検証：node --check（common＋生成物）OK、work-improve/test-fresh.mjsを72合格に更新（新4色・点は分野/シリーズ名称のすぐ左でバッジなし・最小単位/リソースは点なしでバッジのみ名称の右・凡例・フィルタ・URL同期・マップ側静的確認）、既存テスト全合格（catalog162・improve30・preview46・about12・sort16・sidebar23・resclick34・fgb-shp108・csv-coord31・hub-group26・catalog-filter35・unified28）。統合版ZIP再生成（4,961ファイル・43,636,444バイト、381自治体。再生成でサイズ同一）・**未公開**。GitHubバックアップへの反映は未実施。実ブラウザ・実機での見た目は未確認。同日18:13、伊藤さん確認のうえ381自治体版をCloudflare Pages open-data-map-hubへ公開済み（デプロイ ebbdaf89、ZIP machi-geo-portal-unified.zip 43,636,444バイト・4,961ファイル）。公開確認済み：トップ381件・都道府県グループ、播磨町マップ／カタログ、大分県カタログ左バー順。GitHubバックアップは93自治体版まで反映済みで、381自治体分のローカル更新版（`~/workspace/machi-geo-portal-backup/`）を準備済み、GitHubへのアップロードは伊藤さん確認後。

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

サイトキー（build.pyのSITES）：himeji, oita, minato, manazuru, chino, takamatsu, wakayama, sasebo, tamana, taketa, uki, iizuka, toyonaka, toyooka, fukusaki, matsubara, fukuoka, kagoshima, kami, nagasaki, moka, meguro, hirokawa, yokkaichi, wakayamashi, koga, atsugi, minamikyushu, kitakyushu, kyoto、funabashi, ishigaki, saga, fukuokashi, miyakonojo, miyazaki, ikoma, nisshin, tochigi, fukuchiyama, okinawashi, sanda, kurume, oitashi, izumisano, nagasakishi, hyuga, okinawa, miyazakishi, kusatsu, ibaraki, urayasu, shijonawate, seika, kazuno, kuwana, osaka, nobeoka, kameyama, neyagawa, mizumaki, hino, sagashi, sakai, sukagawa, takachiho, kainan, nichinan, hikone, kameoka, naha, maizuru, tagawa, maebashi, takatsuki, nagaokakyo, takeo, kumakogen, takashima, kaizuka, matsuura, ogori, daito, tsuno, yomitan, saikai, omuta, tobe, shimabara, amakusa, sango, minoh, kasuga, ukiha（後半64件は2026-12-16追加、統合版のみ）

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
python3 build.py          # 全サイト個別版生成（site-*/ とZIP）
python3 build.py oita     # 1サイトだけ
python3 build.py unified  # 統合版生成（site-unified/ と machi-geo-portal-unified.zip）。§13参照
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
- 2026-12-16に伊藤さん決定で、GeoJSON 1件・カタログ総数20件以上の64自治体を追加し統合版ZIP生成完了、2026-12-16 13:26に公開済み（デプロイ 082ba1a7）。対象（カタログ総数順）：船橋市（全606件、/funabashi/）、石垣市（全560件、/ishigaki/）、佐賀県（全526件、/saga/）、福岡市（全500件、/fukuokashi/）、都城市（全495件、/miyakonojo/）、宮崎県（全486件、/miyazaki/）、生駒市（全437件、/ikoma/）、日進市（全334件、/nisshin/）、栃木県（全293件、/tochigi/）、福知山市（全260件、/fukuchiyama/）、沖縄市（全258件、/okinawashi/）、三田市（全238件、/sanda/）、久留米市（全212件、/kurume/）、大分市（全207件、/oitashi/）、泉佐野市（全177件、/izumisano/）、長崎市（全155件、/nagasakishi/）、日向市（全144件、/hyuga/）、沖縄県（全142件、/okinawa/）、宮崎市（全140件、/miyazakishi/）、草津市（全138件、/kusatsu/）、茨木市（全137件、/ibaraki/）、浦安市（全132件、/urayasu/）、四條畷市（全112件、/shijonawate/）、精華町（全99件、/seika/）、鹿角市（全91件、/kazuno/）、桑名市（全83件、/kuwana/）、大阪府（全82件、/osaka/）、延岡市（全80件、/nobeoka/）、亀山市（全80件、/kameyama/）、寝屋川市（全74件、/neyagawa/）、水巻町（全72件、/mizumaki/）、日野町（全59件、/hino/）、佐賀市（全58件、/sagashi/）、堺市（全56件、/sakai/）、須賀川市（全53件、/sukagawa/）、高千穂町（全50件、/takachiho/）、海南市（全44件、/kainan/）、日南市（全44件、/nichinan/）、彦根市（全42件、/hikone/）、亀岡市（全40件、/kameoka/）、那覇市（全39件、/naha/）、舞鶴市（全30件、/maizuru/）、田川市（全30件、/tagawa/）、前橋市（全29件、/maebashi/）、高槻市（全28件、/takatsuki/）、長岡京市（全27件、/nagaokakyo/）、武雄市（全27件、/takeo/）、久万高原町（全27件、/kumakogen/）、高島市（全25件、/takashima/）、貝塚市（全25件、/kaizuka/）、松浦市（全25件、/matsuura/）、小郡市（全25件、/ogori/）、大東市（全25件、/daito/）、都農町（全24件、/tsuno/）、読谷村（全24件、/yomitan/）、西海市（全24件、/saikai/）、大牟田市（全24件、/omuta/）、砥部町（全22件、/tobe/）、島原市（全21件、/shimabara/）、天草市（全21件、/amakusa/）、三郷町（全21件、/sango/）、箕面市（全20件、/minoh/）、春日市（全20件、/kasuga/）、うきは市（全20件、/ukiha/）。全64自治体ともGeoJSON実測済み（取得可・地物あり・座標は緯度経度・文字化けなし）で除外なし。内訳は塗分け用ポリゴン（町丁・字界）中心で、生駒市は健康ウォーキングコース24リソース、久留米市は小学校区ポリゴン、大阪府・泉佐野・寝屋川・貝塚・箕面は国勢調査人口ポリゴン、佐賀県・宮崎県・栃木県・大阪府・沖縄県は市町村別ポリゴン。最大は沖縄県約9.3MB・長崎市約6.9MB（サイズ警告対象）。config生成は自動化済み（work-add3/candidates.py→survey.py→gen.py：組織コード・名称・bbox中心/ズーム・ローマ字スラッグ・カタログ総数から site.json/config.js を機械生成し、build.py SITESとhubカードへ追加）。hubカードは計93件（既存29件の後ろに総数順で追加。検索・都道府県フィルタで辿れる。93枚一括描画で遅延表示は入れていない）。統合版のみに追加し個別Pagesプロジェクトは作らない。GAはG-EGFEFVFK9Y。統合版ZIPは1,217ファイル・8,944,079バイト。検証：node --check（site-unified全JS 374ファイル）、work-add3/test-new.mjs 267合格、work-unified 25合格、既存テスト全合格、再生成でZIP内容同一。実測データは work-add3/（candidates.py、survey.py、gen.py、test-new.mjs、added.json、各自治体JSON）。
- 2026-12-16に伊藤さん指示で、GeoJSON 1件・カタログ総数19件以下の残り240自治体も追加し、統合版は333自治体（BODIKのGeoJSON保有自治体331＋港区・高松市。姫路・相生は除く）。ZIP生成済み・当時**未公開**（4,337ファイル、31,868,756バイト。Cloudflare Pages上限20,000ファイル以内。その後333自治体版は2026-12-16 15:04頃、381自治体版は同日18:13に公開済み）。対象一覧は work-add4/added.json（総数順。知名町・東員町・山鹿市・宇治市・大川市・五島市（各全19件）から総数1件の自治体まで）。全240自治体ともGeoJSON実測済み（取得可・地物あり・座標は緯度経度・文字化けなし）で除外なし。内訳は塗分け用ポリゴン217件、国勢調査人口ポリゴン18件、その他5件。最大は新上五島町約8.2MB。スラッグはpykakasiで機械生成し誤読は手修正（work-add4/fixslugs.py。例：知名町=china、北谷町=chatan、向日市=muko）。hubカード333件のため初期表示60件＋「もっと表示」ボタンで段階表示（検索・都道府県フィルタは全件対象、絞り込みで表示件数リセット）。config生成は work-add4/（slugs.py→fixslugs.py→survey.py→gen.py、test-new.mjs 974合格）。除外：GeoJSONなし自治体46件（名古屋市623・大津市524・熊本県428・横須賀市346・豊田市331・静岡市235・東近江市153・三重県126・鹿児島市118・長浜市117・粕屋町110・岸和田市102・熊本市85・杵築市75・直方市72・別府市28・東大阪市27・滋賀県25・湖南市24・摂津市23・橿原市19・奄美市19・宇佐市16・阪南市12・朝来市12・京都市12・薩摩川内市11・岡崎市11・大村市10・日出町8・諫早市6・米原市6・日田市6・太宰府市6・豊後高田市4・豊後大野市4・臼杵市4・岩出市4・南大隅町4・中種子町4・苅田町3・志免町2・小林市2・古座川町2・羽曳野市1・守山市1。地図データがないため入れていない。入れる場合はカタログのみの扱いを伊藤さんに確認）と非自治体8組織（isit九州先端科学技術研究所・fukuoka-toshiken福岡都市圏・sasebo-toshiken西九州させぼ広域都市圏・okinawa-dpf沖縄データプラットフォーム・city久留米広域連携中枢都市圏・isco沖縄ITイノベーション戦略センター・kitakyushu-city-iot北九州市IoT推進ラボ・cscac気候変動情報ネットワークODCS）。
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
- 背景地図：地理院地図（標準・淡色・写真）＋OpenStreetMap公式タイル（tile.openstreetmap.org）。**標準背景は淡色**（伊藤さん決定 2026-12-16。共有URLの b= 指定があればそちら優先）。**CARTOタイルは使わない**（APIキー必須化で「API KEY REQUIRED」透かしタイルがHTTP 200で返る。200＝正常タイルではない）。
- 大容量ファイル：クラスタリング表示＋サイズ警告（通常5MBで確認/20MBで強警告、姫路は20MB/100MB）。座標なし・異常座標のレコードは除外し、除外件数をレイヤ欄に表示する。文字コード判定（Shift_JIS/BOM）は共通app.jsで対応済み。
- カタログページ：全データセットをリアルタイム取得して階層表示（§8）。キーワード検索・形式フィルタ・並び替え（更新日の新しい順／古い順・名前の昇順／降順。ファイル数順は2026-12-16に廃止）・30件ずつの遅延表示。データセットを押すと説明＋リソース一覧（形式バッジ、サイズ、更新日）が開く。各リソース行には「ダウンロード」ボタンが常にある（中継対象ホストは `/proxy/data?download=1&url=...` 経由で Content-Disposition: attachment を付け保存させる。それ以外は公開先URLへ直接リンク）。プレビュー可能な形式（直接表示できるもの：PDF・CSV/TSV・画像・GeoJSON/JSON・TXT・KML/GML/XML・HTML・動画・音声、加えてFGB［2026-12-16伊藤さん指摘で対象化。GeoJSONと同じタブ表示、文字列タブは変換後GeoJSON］）には「プレビュー」ボタンもあり、別ページ preview.html（新規タブ、URLパラメータで url/kind/name/dataset を渡す）で中身を確認できる。展開・変換・抽出などの解析が必要な形式（ZIP・Excel（XLS/XLSX/XLSM）・DOCX/PPTX・GTFS・ODS/ODT等）はプレビュー対象とせずボタンなし（伊藤さん決定 2026-12-16。Excelも含めて全部外す）。リソース行・リソース名のクリックは全形式ともプレビュー画面（preview.html、新規タブ）を開き、ダウンロードは開始しない（プレビュー不可形式はkindなしで開き、メタデータ＋「この形式はプレビューできません」案内＋ダウンロードボタンを表示）。リソース行の表示順は容量、更新日（2026/12/14のようにスラッシュ表記）、プレビュー、ダウンロード（スマホ2行表示でも同じ順序）。形式バッジ・形式フィルタの形式名は、カタログ側で format が空欄のリソース（GeoJSON 13件等）でもURL・ファイル名の拡張子から補うため「その他」に落ちない（2026-12-16修正。全自治体実測で形式「その他」395→171件、うちGeoJSON 13→0件）。プレビューページには「カタログに戻る」「マップに進む」「ポータルに戻る」（姫路はポータル非表示）、「ダウンロード」「公開先で開く」があり、GAタグ入り。PDF/HTMLはiframe埋め込み（HTMLはsandbox付き。中継対象ホストは中継経由でX-Frame-Optionsを外す）、画像はimg表示、CSVはRangeで先頭512KBだけ取得しUTF-8/Shift_JIS判定して100行ずつ表表示、GeoJSON/KML/FGBはタブ表示（地図［背景切替可・初期は淡色］／先頭地物の属性／文字列／表／メタデータ）、JSON/TXT等は先頭512KBをテキスト表示（JSONは整形を試みる）。中継対象外ホストのファイル（例：高松のgithub.com上のPDF2件、和歌山の県サイトPDF等）は直接参照になり、埋め込み不可・CORS不可の場合はリンク案内に落ちる。公式カタログへのリンクも置く。プレビュー画面にはリソースのメタデータ（データセット名・リソース名・形式・サイズ・更新日時・ライセンス・公開先URL・説明）を表示する（GeoJSON/KML/FGBはメタデータタブ、他形式は上部折りたたみ。カタログからURLパラメータで渡し、package_show再取得で補完）。
- GA（Googleアナリティクス）：hubと8サイト（大分・港区・真鶴・茅野・高松・和歌山・佐世保・玉名）は同じプロパティ G-EGFEFVFK9Y（2026-12-15夜に伊藤さん指示で「hubだけ」から変更。サイト別はホスト名で判別）。地図・カタログ両ページにタグ入り。姫路版のみ従来どおり別プロパティ G-EC106H4J0G。

---

## 8. カタログ階層ルール（概要）

詳細は `カタログ階層ルール.md`（最新版）を参照。実装は `common/catalog.js`、判定は表示時にブラウザ側で行い、こちらで持つのはルール（メタデータ）だけ。

- 階層は意味のある段だけ：**分野 → シリーズ → データセット → データ形式**。子数の上限は設けない（「子8以下」の強制分割は無理な分け方が頻発したため2026-12-15に廃止）。
- 分野：統一11分類（防災・安全／健康・福祉／子育て・教育／交通／観光・文化／自然・環境／まちづくり・土地／産業・経済／人口・統計／施設・行政／その他）、常時表示。タイトル×3・タグ×2・説明×1のキーワードスコアで内容判定。CKANグループは人の設定で誤りがあるため参考票+2のみ。汎用語（施設・届出・調査・統計等）は弱く、内容語を強く数える。「その他」は無信号時のみ。地図データ（GeoJSON/KML/SHP等）を持つデータセットは無信号でも「その他」に落とさず「まちづくり・土地」へ入れる（2026-12-16追加。ポリゴン・行政区・小地域・地区界・用途地域・塗分け・地図・GIS等のキーワードも追加）。全30自治体実測（5,288件、GeoJSON保有276件）で分野「その他」は39→38件、うちGeoJSON保有は修正前後とも0件（実例は形式側の「その他」だった。work-sonota/analyze.mjs・before.txt・after.txt）。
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
- 件数対策は階層分割ではなく探し方で担保：検索（中は階層横断フラット表示）、形式・更新時期・大項目フィルタ（中も階層表示のまま該当しない枝を隠す。2026-12-16伊藤さん指示）、並び替え、30件ずつの遅延表示。左バーの並びはデータ形式→更新時期→大項目（分野、件数付き複数選択）。URLクエリは q/format/fresh/field/sort/view/open。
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

- 姫路版の共通化版再公開（未実施。伊藤さんの確認待ち）。あわせてスマホ圧縮・OSM表示の実機確認も伊藤さんの返事待ち。
- 相生市版の公開（「公開はあとで」のまま。スマホ圧縮を適用してから）。
- 真鶴町からの文字化け問い合わせ返信待ち（監視中）。
- Cloudflareアカウントのメール確認完了は未確認（支障なし）。
- スタイル共有の将来構想（未着手）。
- BODIKの非自治体8組織もいつか追加する（2026-12-16 伊藤さん指示「いつか、それらも追加しよう」）。対象：九州先端科学技術研究所（isit、全25件・GeoJSON7件）、沖縄データプラットフォーム（okinawa-dpf、全123件・GeoJSON2件）、気候変動情報ネットワークODCS（cscac、全9件・GeoJSON0件）、久留米広域連携中枢都市圏（city、全7件・GeoJSON2件）、福岡都市圏（fukuoka-toshiken、全4件・GeoJSON3件）、西九州させぼ広域都市圏（sasebo-toshiken、全2件・GeoJSON2件）、沖縄ITイノベーション戦略センター（isco、全1件・GeoJSON1件）、北九州市IoT推進ラボ（kitakyushu-city-iot、全1件・GeoJSON1件）。件数は2026-12-16実測（work-add4/all-orgs.json）。自治体ではないため都道府県グループ・市町村コード順への置き方（別グループ等）を追加時に決める。BODIK自治体377件は取り込み済みで、未収録はこの8組織のみ。
- 381自治体版は2026-12-16 18:13に公開済み（デプロイ ebbdaf89、ZIP machi-geo-portal-unified.zip 43,636,444バイト・4,961ファイル。公開確認済み：トップ381件・都道府県グループ、播磨町マップ／カタログ、大分県カタログ左バー順）。残りはGitHubバックアップへの381自治体分反映のみ：93自治体版までは2026-12-16 15:26に反映済み、381自治体分のローカル更新版（`~/workspace/machi-geo-portal-backup/`）は準備済みで、GitHubへのアップロードは伊藤さん確認後（未アップロード）。非自治体8組織は除外中。

---

## 12. GitHubバックアップ（2026-12-16 伊藤さん決定）

- 公開はCloudflare Pagesのまま。GitHubにはバックアップとしてソースを置く（GitHub Pagesへの移行はしない。中継 `_worker.js` が無いとCORS未開放カタログからデータが取れないため）
- hub＋全サイトで1つのWebサイトとして、リポジトリは1つにまとめる。トップページはhub。姫路・相生も公開リポジトリで問題なし（伊藤さん確認済み）
- GA測定IDは既存のまま使い回す
- バックアップ用に整理したローカルコピー： `~/workspace/machi-geo-portal-backup/`（common/、sites/、build.py、site-hub/、aioi/、docs/、HANDOVER.md、README.md、LICENSE、.gitignore）。生成物（site-*/、ZIP、work-*/）は含めない
- 秘密情報チェック済み（2026-12-16、381自治体版同期後に再確認）：パスワード・トークン類なし。連絡先 chaton.rw@gmail.com は公開済みのため可。要件定義書-姫路市版.md にあった個人メールはバックアップ側のみ chaton.rw@gmail.com に置換済み（原本は未変更。HANDOVER.md原本のメールも chaton.rw@gmail.com のみ）
- 2026-12-16 11:37までに https://github.com/FrozenRay-2026/machi-geo-portal へ全30自治体分（sites/配下含む）のアップロード完了を確認済み
- 大きな変更をしたらバックアップ側も更新すること
- GitHubバックアップは93自治体版まで反映済み（2026-12-16 15:26）。381自治体版（2026-12-16 18:13公開済み、デプロイ ebbdaf89）分のローカル更新版は `~/workspace/machi-geo-portal-backup/` に準備済み（2026-12-16 18:20頃同期、全体806ファイル。sites 382件＝統合版381＋姫路で765ファイル、common 12ファイル、site-hub 5ファイル、build.py、HANDOVER.mdを公開版ソースに同期。aioi/・docs/・README.md・LICENSE・.gitignoreは既存を維持）。バックアップ側で `python3 build.py unified` を実行し、生成ZIPが公開版と同一（43,636,444バイト・4,961ファイル）になることを確認済み。生成物（site-unified/・ZIP）は検証後に除去しソースのみに戻した。秘密情報チェック済み（2026-12-16 18:20頃）：パスワード・トークン類なし、メールは公開済み連絡先 chaton.rw@gmail.com のみ。GitHubへのアップロードは伊藤さん確認後で、まだアップロードしていない

---

## 13. 統合版（1プロジェクト化、2026-12-16 伊藤さん決定）

### 経緯
- 2026-12-16朝、既存8サイト更新＋新規21自治体＋hubの公開中に、**Cloudflare無料枠のWorkers & Pagesプロジェクト上限20件**に到達（既存10件＝8サイト＋hub＋姫路、新規10件＝竹田・宇城・飯塚・豊中・豊岡・福崎・松原・福岡県・鹿児島県・香美まで作成・公開済み。残り新規11件＝長崎県・真岡・目黒・広川・四日市・和歌山市・古賀・厚木・南九州・北九州・京都府とhub更新が未完了）。
- 伊藤さん判断：上限引き上げ申請ではなく**1プロジェクトに統合**する。もともと「hub＋全サイトで全部併せて1つのWebサイト」という方針に合う形。

### 構成・URL設計
- 公開先は既存 **open-data-map-hub** プロジェクト（https://open-data-map-hub.pages.dev/）。統合版ZIPをこのプロジェクトにデプロイする。
- トップ `/` = hub（公開中は381自治体、2026-12-16 18:13公開、デプロイ ebbdaf89。都道府県グループ階層表示・市町村コード順・都道府県≫市町村フィルタ、初期60件＋「もっと表示」段階表示。公開確認済み：トップ381件・都道府県グループ、播磨町マップ／カタログ、大分県カタログ左バー順）。各自治体は `/<key>/`（例 `/oita/`、`/kyoto/`）、カタログ `/<key>/catalog.html`、プレビュー `/<key>/preview.html`。**姫路・相生は含めない**（伊藤さん指示）。
- 生成：`python3 build.py unified` → `site-unified/` と `machi-geo-portal-unified.zip`（公開中381自治体版は4,961ファイル・43,636,444バイト、2026-12-16 18:13公開、デプロイ ebbdaf89）。各自治体サブディレクトリに index/catalog/preview＋assets（app.js等は自治体ごとに複製）。
- 単一 `_worker.js`（`common/worker-unified.template.js` から生成）：パス先頭の自治体キーで判別し、`/<key>/proxy/api/<action>` と `/<key>/proxy/data?url=` を自治体ごとの apiHost／許可データホスト／User-Agent（sites/<key>/site.json の worker 設定）で中継。他自治体の許可ホスト・未許可ホストは403、未知キーは404。
- クライアント側の中継参照は**相対パス化**した（common/app.js・catalog.js・preview.js の `proxy/data?...`、build.py が apiBase `/proxy/api/`→`proxy/api/` に変換）。個別版（ルート配置）でも統合版（サブパス配置）でも同じコードで効く。
- リンク：hubカードは相対パス（`<key>` と `<key>/catalog.html`。build時に site-hub/app.js の pages.dev URLを置換）、各自治体の「ポータルに戻る」は統合版では `../`（個別版は従来どおり hub の絶対URL）。カタログ⇄マップ⇄プレビューは元々相対リンク。
- GA測定IDは既存 G-EGFEFVFK9Y のまま（hub・全自治体ページ）。

### 既存個別URLとの関係
- 個別プロジェクト（oita-open-data-map.pages.dev 等）は当面そのまま残す。統合版公開後は hub 配下パスが正規の導線になる。
- 個別版ZIPも従来どおり `python3 build.py` で生成できる（相対proxy化の影響なし。姫路の apiBase は絶対URLのまま）。
- プロジェクト上限のため、新規自治体は今後**統合版にだけ追加**する（個別プロジェクトは作らない）。追加手順：sites/<key>/ 作成＋build.py SITES追加＋site-hub/app.js カード追加＋`python3 build.py unified`。

### 検証（2026-12-16）
- `node --check`：site-unified 配下の全JS OK。
- `work-unified/test-unified.mjs` 25件合格：ワーカー単体（大分・京都府・港区・高松のapi中継先、和歌山県data中継＋Mozilla UA、他自治体ホスト403、姫路404、静的素通し）、jsdomカタログ（大分425件・港区268件・高松111件、fetch経路が `/<key>/proxy/api/package_search`、「ポータルに戻る」=`../`）、hubカード29件・相対リンク。
- build.py再実行でZIP同一（冪等）。
- 未検証：実ブラウザ・実機、Pages上でのワーカー実動作（公開後に確認。特に `/<key>/` のディレクトリインデックスと中継）。

### 形式「その他」修正＋Excelプレビュー（2026-12-16 08:45実装、同日公開済み）
- 伊藤さん指摘「GeoJSONがその他に含まれることがある」「EXCELはプレビュー表示にならない？」への対応。公開は別途確認。
- 実測：分野「その他」にGeoJSON保有データセットは0件。実例は形式側で、カタログの format 空欄のGeoJSON 13件（福岡県ふくおか森林オープンデータ3件、佐世保市犬猫の飼い主支援マップ1件、高松市7件、豊岡市学校区2件）が形式バッジ・形式フィルタで「その他」になっていた。formatOf が拡張子（URL・ファイル名）から形式を補うよう修正し、形式「その他」は全自治体で395→171件（うちGeoJSON 13→0件）。分野側も地図データの受け皿（無信号時はまちづくり・土地）と地図系キーワードを追加し、分野「その他」39→38件。
- Excelプレビュー実装：XLS/XLSX/XLSMにプレビューボタン（kind=excel）。preview.htmlでSheetJS 0.18.5（cdnjs）を動的読み込みし、シート切替・100行ずつ・先頭30列まで表表示。取得上限20MB、失敗時はフォールバック案内。実XLSX（openpyxl生成）と実XLS（BIFF8）の解析をSheetJS実物で確認済み。
- 検証：jsdomテスト work-catalog/test-catalog.mjs 174件合格（Excelボタン・表表示・シート切替・フォールバック、GeoJSONがその他形式にならないことを含む。玉名の分野数は7→8に期待値更新）。node --check 全生成物OK。個別ZIP全30件＋統合版ZIP（machi-geo-portal-unified.zip 1,810,031バイト）再生成済み。未検証：実ブラウザ・実機、Pages上での中継経由Excel取得、CDN読み込みの実動作（公開後確認）。

### 改良38件（2026-12-16 09:05実装、同日09:03頃に統合版として公開済み）
- 伊藤さん指示「バックアップ取ってから、全部直してアップロードして」への対応。統合版ZIPを open-data-map-hub プロジェクトへデプロイし公開済み（伊藤さんへ報告済み）。GitHubバックアップのsites配下も同日11:37に完了報告済み。高1〜6・中7〜32・低33〜38を全て実装（見送りなし。制限は下記）。
- プレビュー：kind全16種（pdf/html/image/csv/excel/json/text＋zip/docx/pptx/geojson/kml/video/audio/ods/odt）。ZIP中身一覧（中央ディレクトリ読み）、GTFS内CSV表表示（DecompressionStream）、DOCX/PPTX/ODTテキスト抽出（JSZip CDN）、GeoJSON/KML地図＋属性表（Leaflet、1,000地物・8MB上限）、動画/音声、ODS（SheetJS）、画像原寸切替＋EXIF撮影日時のみ（位置情報は読まない）、CSV文字コード切替・続き取得（Range）、Excel結合セル・日付整形、読み込み経過/タイムアウト/再試行、スマホ表（左端列固定・セル全文・文字サイズ）、PDF「公開先で開く」primary化、ヘッダー圧縮。制限：ZIP64・20MB超Office/Excel・8MB超GeoJSONはフォールバック案内。
- カタログ：検索状態URL同期（q/format複数/sort/view/open、popstate・スクロール復元）、表記ゆれ正規化（NFKC・かな・漢数字）、開閉/スクロール保持・件数内訳（ファイル数併記）、新着バッジ（30日以内）、形式フィルタ複数選択、詳細にライセンス・更新頻度、スマホ2行リソース行、取得中件数表示、プリコネクト。
- 地図：「このサイトについて」のGA表記修正、ポップアップスマホ最適化（85vw・閉じる40px）、レイヤ重なり順変更（専用Pane、レイヤ欄は前面が上）、数値範囲フィルタ（自動検出最大4属性、AND）、チップ色見本、背景地図をURLハッシュに含める（新形式 #m=..&l=下→上&b=std|pale|photo|osm、旧形式互換）、現在地失敗ステータス表示、シートハンドル34px、検索フォーカスで全開、横向き左パネル。
- 共通：GAイベント（download/preview_open/layer_show/catalog_search/hub_click、自治体キー付き、検索語は含めない）、focus-visible・モーダルフォーカストラップ/Esc、ダークモード（prefers-color-scheme、地図タイルはそのまま）、印刷CSS、PWA（build.pyがmanifest.webmanifest＋icon-192/512.pngを自前生成、Service Workerなし。hub単体は `python3 build.py hub` 新設）、hub自治体検索・都道府県フィルタ（29件、key/pref追加）。
- 生成物：個別ZIP全30自治体（各約92〜99KB、15ファイル）、hub ZIP 26,209バイト（8ファイル）、統合版 machi-geo-portal-unified.zip 2,667,927バイト（385ファイル、自治体29件、manifest30件）。
- 検証：node --check（app/catalog/preview/hub）OK、work-catalog/test-catalog.mjs 174合格、work-unified/test-unified.mjs 25合格、work-improve/test.mjs 29合格（新規）。各担当のjsdom/単体テストも合格。未検証：実ブラウザ・実機（Pane重なり、横向き、ダークモード、Leaflet実表示、PDF iframe、PWAインストール可否）は公開前に確認。

### プレビュー対象の絞り込み（2026-12-16 12:15実装、未公開）
- 伊藤さん決定：「例外形式（解析が必要な形式）はプレビュー不可で構いません。そもそもプレビュー対象としないでください」「Excelも含めて全部外して」。プレビュー方針は**直接表示できる形式のみ**。
- 外した形式：ZIP（中身一覧・GTFS内CSV展開）、XLS/XLSX/XLSM、DOCX/PPTX、GTFS、ODS/ODT。common/catalog.js の PREVIEW_KINDS と拡張子判定から削除し、カタログのリソース行にプレビューボタンを出さない（ダウンロードのみ）。common/preview.js から該当解析コード（SheetJS・JSZipのCDN読み込み、ZIP中央ディレクトリ解析、DecompressionStream展開、Officeテキスト抽出、fetchFull）と関連CSS（preview-zip-name／preview-doc／preview-sheet-select）を削除。preview.jsは1,262行→846行。旧URLで kind=excel 等を直接開いても「この形式はプレビューできません」案内のみ。
- 残した形式：PDF、CSV/TSV、画像（JPEG/PNG/GIF/WEBP/SVG）、GeoJSON/JSON、TXT、KML/GML/XML、HTML、動画（MP4/WEBM/MOV）・音声（MP3/WAV/OGG/M4A）。GeoJSON/KMLの地図表示（Leaflet）は直接表示の範囲として残した。
- 検証：node --check（common＋生成物のpreview.js/catalog.js）OK。work-catalog/test-catalog.mjs 162合格（解析形式はダウンロードのみ・kind直接指定でも対象外を含む。形式フィルタ複数選択化・GeoJSON地図プレビュー化に伴う既存テストの期待値ずれも併せて修正）、work-improve/test.mjs 30合格、work-unified/test-unified.mjs 25合格。
- 生成物：統合版 machi-geo-portal-unified.zip 2,533,337バイト（385ファイル、自治体29件）、個別ZIP全30自治体（各87,810〜93,960バイト、姫路は from-drive/himeji-deploy.zip 104,246バイト）、hub ZIP 26,209バイト（変更なし）。**未公開。公開前に伊藤さんに確認すること。**

### 背景標準＝淡色・GeoJSONプレビュータブ・メタデータ表示（2026-12-16 12:20実装、未公開）
- 伊藤さん指示：「Webマップの標準は淡色地図とします」「ジオジェイソンのプレビューでは、背景切り替え可能とします」「タブ表示で、『先頭地物の属性』と文字列での表示、表での表示などを切り替えられるようにします」「各リソースのプレビュー画面にて、リソースのメタデータを表示してください」。
- メインマップ（common/app.js）：初期背景を淡色（GSI pale）に変更。共有URLに背景指定（`b=std|pale|photo|osm`）がある場合はそちらを優先。背景切替UI（標準・淡色・写真・OpenStreetMap）は現状維持。
- GeoJSON/KMLプレビュー（common/preview.js）：タブ表示に変更。タブは「地図」（既定）／「先頭地物の属性」／「文字列」／「表」／「メタデータ」の5つ。地図には背景切替（標準・淡色・写真・OpenStreetMap、初期は淡色）を追加。先頭地物の属性はキー・値の表。文字列は整形表示（1MB超は整形せず原文、表示上限512K文字、行数・全体サイズ表示、巨大ファイルは冒頭のみ＋案内）。表は全地物の属性表（列＝全地物キーの和集合、収集上限100列・表示は先頭30列、100件ずつページング）。KMLも同様（名前・説明・ExtendedDataのData/SimpleDataを属性として抽出）。8MB超GeoJSON／解析不能な切り捨てKMLは地図・属性・表を案内のみとし、文字列タブ（冒頭のみ）を既定表示。タブはスマホで横スクロール可・ダークモード対応（preview.template.html）。
- メタデータ表示：項目はデータセット名（公式カタログへのリンク付き）／リソース名／形式／サイズ／更新日時（無ければデータセット更新日時）／ライセンス（URLがあればリンク）／公開先URL／リソース説明／データセット説明。カタログ（common/catalog.js）がプレビューリンクのURLパラメータ（format/size/updated/rid/rdesc/dsname/license/license_url/dsupdated/desc［説明は1,000文字まで］）で渡し、プレビュー側はカタログAPI（`package_show?id=<dsname>`、中継経由可）を再取得して説明全文などを補う。再取得できない場合はURLパラメータ分のみ表示。サイズ不明時は取得できた全体サイズで補完。GeoJSON/KMLは「メタデータ」タブ内、他形式（PDF/CSV/画像等）は画面上部の折りたたみ（既定で開、#previewMeta）に表示。プレビュー取得失敗時も上部にメタデータを出す。
- 検証：node --check（common＋生成物）OK。work-improve/test-preview.mjs 39合格（新規：淡色初期・背景切替ラベル・タブ5つ・先頭属性・文字列整形/行数・表のキー和集合/件数・メタデータ全項目とAPI再取得による説明全文・CSV上部折りたたみ・KML ExtendedData・8MB超の文字列既定）。work-catalog/test-catalog.mjs 162合格、work-improve/test.mjs 30合格、work-unified/test-unified.mjs 25合格。未検証：実ブラウザ・実機（タブの見た目、Leaflet背景切替の実表示、package_show再取得の実カタログ応答）は公開前に確認。
- 生成物：統合版 machi-geo-portal-unified.zip 2,671,237バイト（385ファイル、自治体29件）、個別ZIP全30自治体（各92,565〜98,716バイト、姫路は from-drive/himeji-deploy.zip 109,007バイト）。**未公開。公開前に伊藤さんに確認すること。**（直前の「プレビュー対象の絞り込み」も未公開のまま本版に含まれる）

### 属性ホバー表示・スマホの属性ボックス制限（2026-12-16 12:23実装、未公開）
- 伊藤さん指示：「ジオジェイソンプレビューでは、カーソルを近づけると属性が表示されるようにしてください」「この機能は、データマップも同様ですがスマホ版だと大きく表示されすぎて不便です。スマホ版は表示されるボックスのサイズを制限してください」。
- GeoJSON/KMLプレビュー（common/preview.js の bindAttr）：地物にホバー（PC、`(hover: hover) and (pointer: fine)` のときだけ）で属性ツールチップ（sticky・カーソル追従、先頭10件＋「他N件（クリックで全属性）」、値は80文字で省略）、タップ／クリックで全属性ポップアップ（内部スクロール、URLはリンク化）。従来の「名称のみポップアップ」は廃止し全属性表示に変更。KMLも名前・説明・ExtendedDataの全属性が対象。属性が無い地物は「属性はありません。」と表示。
- スマホ制限（幅768px以下）：メインマップ（common/app.js の bindPopup オプション＋common/style.css）とプレビュー（preview.js の attrPopupOptions＋common/preview.template.html）とも、属性ボックスを画面幅80%・高さ40dvh以下に制限し内部スクロール。PCは従来どおり最大幅340px・高さ55dvh以下。ツールチップも最大幅 min(340px, 80vw)・高さ40dvh以下（preview.template.html の .leaflet-tooltip.attr-tip、ダークモード対応）。
- 検証：node --check（common＋生成物）OK。work-improve/test-preview.mjs 46合格（新規：ホバー属性ツールチップ GeoJSON/KML・タップ用ポップアップ・80vw/40dvh制限の静的確認）、work-catalog/test-catalog.mjs 162合格、work-improve/test.mjs 30合格、work-unified/test-unified.mjs 25合格。未検証：実ブラウザ・実機（ホバーの追従、スマホ実機でのボックスサイズ）は公開前に確認。
- 生成物：統合版 machi-geo-portal-unified.zip 2,709,956バイト（385ファイル、自治体29件）、個別ZIP全30自治体（各93,900〜100,049バイト、姫路は from-drive/himeji-deploy.zip 110,341バイト）。**未公開。公開前に伊藤さんに確認すること。**（直前の「プレビュー対象の絞り込み」「淡色標準・プレビュータブ・メタデータ」も未公開のまま本版に含まれる）

### 更新の新しさ表示（2026-12-16 12:35実装、未公開）
- 伊藤さん指示：「1ヶ月以内に更新されたリソースが分かりやすくなるよう表示を工夫してほしい。案を出して」→案1・3・4・6を採用。「なお、1年以内は緑です。1年以内に更新、3年以内に更新も追加してください」。
- 仕様（カタログ・マップ共通、2026-12-16 17:50変更）：色の点＝1ヶ月以内:赤／1年以内:黄／3年以内:緑／それ以降:灰。点はグループ（分野）・シリーズの名称のすぐ左にだけ付ける。「新着」バッジは1ヶ月以内更新のときだけ、最小単位（データセット）とリソースの名称に空白（margin-left:.5em）を空けて右に付ける。グループ・シリーズには付けない。点・バッジの title/aria-label に「更新: YYYY/MM/DD（○○以内に更新）」を出す。凡例をカタログとマップに表示。ダークモード用に明るい色を用意（catalog.css の --cat-fresh-*、style.css の .fresh-*。ダークは赤#ff6b6b／黄#ffd43b／緑#69db7c／灰#868e96）。
- 判定はリソースの更新日時（last_modified、無ければ created）。カタログ：分野行・シリーズ行（年サブグループ含む）は配下リソースの最新更新で点の色を判定、データセット行（最小単位）は配下最新・リソース行は自身の更新日時で新着バッジを判定（リソースに日時が無ければ metadata_modified で代用）。データセット行の「更新」日付表示も最新リソースの日付（無ければ metadata_modified）。従来の isRecent（metadata_modified 30日以内）は廃止。
- カタログ絞り込み：ツールに「更新時期」セレクト（指定なし／1ヶ月以内に更新／1年以内に更新／3年以内に更新、#catalogFresh）を追加。選択中も階層表示のまま（2026-12-16変更。左バーのデータ形式の下に配置）、配下リソースの最新更新が期間内のデータセットだけを出す。URLクエリ `fresh=month|year|3year` で同期（popstate復元・revealDatasetも対応）。GA catalog_search に fresh を追加（検索語は送らない）。
- マップ側：グループ見出しの名称のすぐ左に点（配下データセットの最新更新で判定）、データセット一覧の各カード（単一・複数リソースとも）と複数リソースの各行は名称に空白を空けて右に新着バッジのみ表示。更新日時は config には無く、カタログAPI（package_search）でリアルタイム取得した meta.resources の last_modified/created を resolveFreshResources が cfg.resources へ引き継ぐ（latestGeoJson 差し替え時も同様）。表示対象リソースの最新更新で判定し、取れなければ metadata_modified で代用。カードの「更新」日付も最新リソースの日付。
- 検証：node --check（common＋生成物）OK。work-improve/test-fresh.mjs 57合格（新規：4色の点・新着バッジ・リソース判定［メタ古/リソース新→新着、メタ新/リソース古→非新着］・日時なし代用・分野行の点・凡例・フィルタ3期間・URL同期/復元・マップ側静的確認）。work-catalog/test-catalog.mjs 162合格、work-improve/test.mjs 30合格、work-improve/test-preview.mjs 46合格、work-unified/test-unified.mjs 25合格。未検証：実ブラウザ・実機での点・バッジ・凡例の見た目（公開前に確認）。
- 生成物：統合版 machi-geo-portal-unified.zip 2,790,672バイト（385ファイル、自治体29件）、個別ZIP（姫路・相生を除く29自治体、各96,679〜102,834バイト）。**未公開。公開前に伊藤さんに確認すること。**（直前の未公開変更＝プレビュー対象の絞り込み・淡色標準・プレビュータブ・メタデータ・属性ホバー・スマホ属性ボックス制限も本版に含まれる）

### 「このサイトについて」の配置変更（2026-12-16 12:40実装、未公開）
- 伊藤さん指示：「このサイトについて、は出典欄の右端にリンク付きで同じ書式で配置して」。
- マップ（common/index.template.html）：ヘッダーの「このサイトについて」ボタンを廃止し、出典欄（footer）の右端に同じ書式（footerのフォント・色を継承、`.foot-about { margin-left: auto; }`）のリンク `#aboutBtn`（href="#about"）を配置。クリックで従来のモーダルを開く（common/app.js：preventDefault＋openModal）。`index.html#about` で開いた場合もモーダルを開く。footerはflex＋折り返し可でスマホでも崩れない。横向き低い画面では従来footer非表示だったが、about導線確保のため小さいfooterを表示に変更。旧 `#aboutBtn` ボタン書式（style.css）は削除。
- カタログ／プレビュー（common/catalog.template.html／preview.template.html）：従来about導線が無かったため、出典欄（footer）右端に同じ書式で「このサイトについて」リンク（`index.html#about`、マップのモーダルを開く）を追加。
- hub（site-hub/index.html）：aboutは本文セクション（`id="about"` を付与）。footer右端に同じ書式で `#about` へのリンクを追加（site-hub/style.css の `.foot-about`）。
- 検証：node --check（common＋生成物）OK。work-improve/test-about.mjs 12合格（新規：ヘッダーにaboutなし・各footer右端リンク・右端配置CSS・旧書式なし・クリック/#about接続）。work-catalog/test-catalog.mjs 162合格、work-improve/test.mjs 30合格、work-improve/test-preview.mjs 46合格、work-improve/test-fresh.mjs 57合格、work-unified/test-unified.mjs 25合格。未検証：実ブラウザ・実機でのfooterの見た目（公開前に確認）。
- 生成物：統合版 machi-geo-portal-unified.zip 2,796,146バイト（385ファイル、自治体29件）、個別ZIP全30自治体（各96,865〜103,019バイト、姫路は from-drive/himeji-deploy.zip 113,318バイト）、hub ZIP open-data-map-hub.zip 26,284バイト。**未公開。公開前に伊藤さんに確認すること。**（直前の未公開変更も本版に含まれる）

### カタログ冒頭文の削除（2026-12-16 12:35実装、未公開）
- 伊藤さん指示：「データカタログの最初の文章の、分野・シリーズを、、、以降は不要です。削除してください」
- common/catalog.template.html の冒頭文（.catalog-lead）から「分野・シリーズを開いていくとデータセットにたどり着き、データセット名を押すとCSV・PDFなどのファイル一覧が開き、各ファイルは「ダウンロード」でき、プレビュー可能な形式は「プレビュー」で中身を確認できます。キーワードで探すと、階層を解いて該当分だけが表示されます。ファイルは公開先から直接開きます（このサイトでは複製・保存していません）。」を削除。残るのは「○○が公開しているオープンデータの全データセット一覧です。公式カタログ（…）をリアルタイムで参照しているので、常に最新の内容が表示されます。」のみ。代替文は追加しない。
- 他画面の同文確認：hub（site-hub/index.html）に「データは複製・保存していません。」を含む類似文があるが、カタログ冒頭文と同文ではないため未変更（削除はカタログのみ）。
- 検証：node --check（common/app.js・catalog.js・preview.js）OK。jsdomテスト全合格：work-catalog/test-catalog.mjs 162、work-improve/test.mjs 30、work-improve/test-preview.mjs 46、work-improve/test-fresh.mjs 57、work-improve/test-about.mjs 12、work-unified/test-unified.mjs 25。生成物の catalog.html に削除文が残っていないことを確認。
- 生成物：統合版 machi-geo-portal-unified.zip 2,789,918バイト（385ファイル、自治体29件）、個別ZIP全30自治体（各96,649〜102,800バイト、姫路は from-drive/himeji-deploy.zip 113,099バイト）、hub ZIP open-data-map-hub.zip 26,284バイト。**未公開。公開前に伊藤さんに確認すること。**（直前の未公開変更も本版に含まれる）

### カタログ並び替え仕様変更（2026-12-16 12:38実装、未公開）
- 伊藤さん指示：「ファイル数の多い順は不要です。更新日と名前は昇順降順を選択できるようにして」
- 選択肢（common/catalog.template.html の #catalogSort）：更新日の新しい順（`modified`、既定）／更新日の古い順（`modified-asc`）／名前の昇順（`title`）／名前の降順（`title-desc`）。「ファイル数の多い順」（旧値 `resources`）は削除。既存の関連度順など他選択肢は元々なし。
- common/catalog.js：sortNodes（階層表示のノード順）と sortDatasets（一覧表示・シリーズ内データセット順）の両方に4種を実装。更新日は metadata_modified、名前は localeCompare('ja')。URLクエリ `sort` 同期は従来どおり（既定 `modified` は省略）。旧URL `?sort=resources` は既定の新しい順に落として壊れない。
- 検証：node --check（common＋全生成物 catalog.js）OK。work-improve/test-sort.mjs 16合格（新規：選択肢一覧・一覧表示4種・階層表示・旧パラメータ・URL同期/省略）。既存テスト全合格：work-catalog/test-catalog.mjs 162、work-improve/test.mjs 30、test-preview.mjs 46、test-fresh.mjs 57、test-about.mjs 12、work-unified/test-unified.mjs 25。生成物に「ファイル数の多い順」が残っていないことを確認。
- 生成物：統合版 machi-geo-portal-unified.zip 2,792,116バイト（385ファイル、自治体29件）、個別ZIP全30自治体（各96,725〜102,879バイト、姫路は from-drive/himeji-deploy.zip 113,174バイト）、hub ZIP open-data-map-hub.zip 26,284バイト。**未公開。公開前に伊藤さんに確認すること。**（直前の未公開変更も本版に含まれる）

### カタログ左バー（データ形式）（2026-12-16 12:40実装、未公開）
- 伊藤さん指示：「左にバーを追加して、データ形式を選べるようにして。参考は姫路市オープンデータカタログ」
- 参考にした点：姫路市カタログ（CKAN系）のデータセット検索画面にある左側ファセット欄＝左カラムに絞り込み項目を常設し、項目名＋件数を一覧表示して選ぶ形。これに合わせ、従来ツールバーのドロップダウンだった形式フィルタを左バー（common/catalog.template.html の .catalog-layout > aside.catalog-sidebar）へ移設・統合（重複なし）。見出し「データ形式」＋選択中件数、形式ごとにチェックボックス＋形式名＋件数バッジ（件数の多い順、複数選択可）、「選択を解除」ボタン（未選択時は無効）。
- レイアウト（common/catalog.css）：PCは左バー220px＋一覧の2カラム（本文最大幅1180px）、左バーは sticky 追従、形式一覧はバー内スクロール。スマホ（760px以下）は1カラムで左バーを上部に回し、details で折りたたみ（common/catalog.js が初期は閉じる。URLで形式選択中なら開く）。印刷時は左バー非表示。ダークモードは既存変数で対応。
- 併用：検索・更新時期絞り込み・並び替え・URLクエリ同期（format=カンマ区切り複数）は従来どおり。旧ドロップダウン用の外側クリック/Esc/Tabトラップ処理は削除（Escはデータセット詳細を閉じる用途のみ）。
- 検証：node --check（common＋生成物 catalog.js/app.js/preview.js）OK。work-improve/test-sidebar.mjs 23合格（新規：左バー配置・ツールバー重複なし・形式＋件数順・複数選択絞り込み・URL同期/復元・解除・検索/更新時期/並び替え併用・スマホ折りたたみ静的確認）。既存テスト全合格：work-catalog/test-catalog.mjs 162、work-improve/test.mjs 30、test-preview.mjs 46、test-fresh.mjs 57、test-about.mjs 12、test-sort.mjs 16、work-unified/test-unified.mjs 25。未検証：実ブラウザ・実機での左バーの見た目（公開前に確認）。
- 生成物：統合版 machi-geo-portal-unified.zip 2,799,654バイト（385ファイル、自治体29件）、個別ZIP全30自治体（各96,985〜103,138バイト、姫路は from-drive/himeji-deploy.zip 113,433バイト）、hub ZIP open-data-map-hub.zip 26,284バイト。**未公開。公開前に伊藤さんに確認すること。**（直前の未公開変更も本版に含まれる）

### リソース行クリック＝プレビュー画面・表示順変更（2026-12-16 12:43実装、未公開）
- 伊藤さん指示：「リソースをクリックしたときの挙動は、プレビュー画面が開くことです。ダウンロードは望んでいません」「リソース行の表示順を『データ容量、更新日（/で表記）、プレビュー、ダウンロード』の順にしてください」
- 従来はリソース名リンクが公開先ファイルへ直接つながっており、クリックでファイルが開く／ダウンロードされていた。common/catalog.js の resourceRow を変更し、リソース名リンクは全形式とも preview.html（新規タブ）へのリンクにした。行自体のクリックでもプレビュー画面を開く（li に data-preview、listEl のクリック委譲で window.open。リソース名・プレビュー／ダウンロードボタンはリンク自体の動作に任せ二重発火なし。文字選択中のクリックでは開かない）。行は cursor: pointer＋ホバー背景（common/catalog.css）。
- プレビュー不可形式（Excel・ZIP等）は kind パラメータなしで preview.html を開く。画面側（common/preview.js）は既存動作でメタデータ（上部折りたたみ）＋「この形式はプレビューできません」案内＋「ダウンロード」「公開先で開く」ボタンを表示する。プレビューボタンは従来どおり直接表示形式のみ、ダウンロードボタンは常置。
- 表示順：容量、更新日、プレビュー、ダウンロード。DOM順を badge→名前→メタ（容量｜更新日）→ボタンに変更。更新日はスラッシュ表記（2026/12/14。fmtDate を変更したためカタログ内のデータセット行「更新」日付・新しさ表示の title もスラッシュ表記。プレビュー画面のメタデータ更新日時は従来どおりハイフン表記）。スマホ2行表示は既存グリッド（1行目=形式+名前、2行目=メタ+ボタン）で同じ順序を保つ。
- GA：行・名前クリックも preview_open（形式・kindのみ）として計測。ダウンロードボタンは従来どおり download。
- 検証：node --check（common＋生成物 catalog.js/preview.js）OK。work-improve/test-resclick.mjs 34合格（新規：名前リンクがpreview.html・kind有無・ボタン有無・表示順・スラッシュ日付・スマホ順序CSS・行クリックで開く・ボタン/名前/ダウンロードで二重発火なし・プレビュー不可画面のメタデータ＋案内＋ダウンロード）。既存テスト全合格：work-catalog/test-catalog.mjs 162、work-improve/test.mjs 30、test-preview.mjs 46、test-fresh.mjs 57（title日付の期待値をスラッシュ表記に更新）、test-about.mjs 12、test-sort.mjs 16、test-sidebar.mjs 23、work-unified/test-unified.mjs 25。未検証：実ブラウザ・実機での行クリック・ホバー・スマホ2行表示の見た目（公開前に確認）。
- 生成物：統合版 machi-geo-portal-unified.zip 2,820,882バイト（385ファイル、自治体29件）、個別ZIP全30自治体（各97,717〜103,870バイト、姫路は from-drive/himeji-deploy.zip 114,165バイト）、hub ZIP open-data-map-hub.zip 26,284バイト（変更なし）。**未公開。公開前に伊藤さんに確認すること。**（直前の未公開変更も本版に含まれる）

### 新着バッジの位置変更（2026-12-16 12:51実装、未公開）
- 伊藤さん指示：「新着バッチはリソース名称のすぐ右がいい」
- カタログのリソース行：点＋「新着」バッジ（.fresh-mark）を容量・更新日のメタ欄先頭から、リソース名のすぐ右（.res-name-wrap 内、名前の直後）へ移動。点だけメタ欄に残すとバッジと離れて不自然なため、点も一緒に名前の右へ揃えた。メタ欄は容量｜更新日のみ。スマホ2行表示でも1行目の名前の右に収まる（名前は省略表示、バッジは縮まない）。
- データセット行・シリーズ行・分野行（カタログ）：従来は名称が flex:1 で点＋バッジが右端に寄っていたため、名称を flex:0 1 auto にし、形式バッジ／件数を margin-left:auto で右端へ送ることで、点＋バッジを名称のすぐ右に揃えた。
- マップ側：データセットカード（単一・複数とも）と複数リソース各行も同様に名称 flex:0 1 auto とし、「表示中」バッジ／容量を margin-left:auto で右端へ。点＋新着バッジは名称のすぐ右。
- 検証：node --check（common＋生成物）OK。work-improve/test-fresh.mjs 60合格（位置の新規確認3件追加：リソース名の直後・メタ欄に点/バッジなし・データセット行も名称の直後）。既存テスト全合格：work-catalog/test-catalog.mjs 162、work-improve/test.mjs 30、test-preview.mjs 46、test-about.mjs 12、test-sort.mjs 16、test-sidebar.mjs 23、test-resclick.mjs 34、work-unified/test-unified.mjs 25。未検証：実ブラウザ・実機での見た目（公開前に確認）。
- 生成物：統合版 machi-geo-portal-unified.zip 2,828,741バイト（385ファイル、自治体29件）、個別ZIP全30自治体（各97,988〜104,141バイト、姫路は from-drive/himeji-deploy.zip 114,436バイト）、hub ZIP open-data-map-hub.zip 26,284バイト（変更なし）。**未公開。公開前に伊藤さんに確認すること。**（12:46公開版 be1bb278 には本変更は含まれない）

### 新着バッジ・色の点の仕様変更（2026-12-16 17:52実装、同日18:13に381自治体版として公開済み）
- 伊藤さん指示：「新着は名称に空白空けて右。また、グループやシリーズには新着をつけませんが、リソースと最小単位（リソースの次）にはつけてください。バッチは名称のすぐ左で、グループやシリーズにつけてください。1ヶ月以内は赤、1年以内は黄色、3年以内は緑で、それ以降は灰色です」
- 色の点：1ヶ月以内=赤（#d32f2f）／1年以内=黄（#f9a825）／3年以内=緑（#2e7d32）／それ以降=灰（#9e9e9e）。ダークモードは赤#ff6b6b／黄#ffd43b／緑#69db7c／灰#868e96。クラスは .fresh-month/.fresh-year/.fresh-3year/.fresh-old（旧 .fresh-week 廃止）。凡例（catalog.template.html／index.template.html）も新基準に更新。
- 点の付与範囲：カタログは分野行・シリーズ行（年サブグループ含む）の名称のすぐ左（collapsibleSection で点→名称の順）。マップはグループ見出しの名称のすぐ左（開閉矢印の次）。判定は配下リソースの最新更新。
- 新着バッジの付与範囲：1ヶ月以内更新のときだけ、カタログは最小単位（データセット行）とリソース行、マップはデータセット行とリソース行の名称に空白（.ds-new の margin-left:.5em）を空けて右。グループ・シリーズには付けない。最小単位・リソース行に点は付けない。
- 実装：common/catalog.js・common/app.js の freshMarkHtml を freshDotHtml／freshBadgeHtml に分割。判定は従来どおりリソース更新日時（last_modified、無ければ created。無ければ metadata_modified で代用）。
- 検証：node --check（common＋生成物）OK。work-improve/test-fresh.mjs 72合格（新4色・凡例・分野行の点が名称のすぐ左でバッジなし・シリーズ行バッジなし・最小単位/リソースは点なしでバッジのみ名称の右・空白CSS・フィルタ3期間・URL同期/復元・マップ側静的確認）。既存テスト全合格：work-catalog/test-catalog.mjs 162、work-improve/test.mjs 30、test-preview.mjs 46、test-about.mjs 12、test-sort.mjs 16、test-sidebar.mjs 23、test-resclick.mjs 34、test-fgb-shp.mjs 108、test-csv-coord.mjs 31、test-hub-group.mjs 26、test-catalog-filter.mjs 35、work-unified/test-unified.mjs 28。未検証：実ブラウザ・実機での見た目（公開前に確認）。
- 生成物：統合版 machi-geo-portal-unified.zip 43,636,444バイト（4,961ファイル、自治体381件。再生成でサイズ同一）。**2026-12-16 18:13にCloudflare Pages open-data-map-hubへ公開済み（デプロイ ebbdaf89）。**公開確認済み：トップ381件・都道府県グループ、播磨町マップ／カタログ、大分県カタログ左バー順。（直前の未公開変更も本版に含まれる）
