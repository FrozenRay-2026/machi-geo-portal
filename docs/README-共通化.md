# オープンデータマップ共通化メモ（2026-12-15）

姫路市・大分県・港区・真鶴町・茅野市版の共通部分を1か所にまとめ、
サイトごとの差分を最小化した。hub（site-hub、まちジオポータル）は対象外。

## 構成

- `common/` … 共通コア（ここを直せば全サイトに効く）
  - `app.js` … 全サイト共通プログラム。サイト差分は `window.SITE_CONFIG`
    （index.html内に生成）と `window.DATASET_CONFIG`（config.js）から読む
  - `style.css` / `LICENSE`
  - `index.template.html` / `worker.template.js` / `README.template.md`
    … `{{...}}` を site.json の値で置換して生成
- `sites/<key>/` … サイトごとの差分だけ
  - `site.json` … タイトル・文面（このサイトについて等）・初期表示・
    カタログAPI/中継先ドメイン・GA測定ID・特殊処理オプション
  - `config.js` … データセット一覧（`window.DATASET_CONFIG`）
  - `extra/` … サイト固有ファイル（姫路の `himeji-dashboard.html`）
- `build.py` … 生成スクリプト
- `site-<key>/` と各ZIP … 生成物（直接編集しない。直すなら common/ か sites/）

## 特殊処理のオプション

- `config.js` のデータセット単位: `latestGeoJson`（月次最新リソース差し替え、港区）、
  `popupHide`（茅野市）。文字化け属性のCSV差し替え（旧 `csv`、真鶴町）は
  2026-12-15に廃止（データは公開先そのまま表示する方針）
- `site.json` の `app`: `useProxy`（中継の有無）、`catalogFq` / `orgPrefix`
  （対象絞り込み）、`keepConfigSize`（港区）、`sortByConfigOrder`（茅野市）、
  `excludeInvalidCoords`（姫路は false で従来どおりジオメトリ有無のみ）、
  `bigWarn` / `hugeWarn`（サイズ警告のしきい値）

## 修正手順

1. 共通の修正は `common/`、サイト固有は `sites/<key>/` を編集
2. `python3 build.py`（1サイトだけなら `python3 build.py oita` 等）
3. 生成された `site-<key>/` とZIPを確認
4. 公開（Cloudflareへのデプロイ）は毎回伊藤さんの確認を取ってから

## カタログページ（2026-12-15追加）

各サイトに `catalog.html`（全データセット一覧）を生成する。
`common/catalog.template.html` / `catalog.js` / `catalog.css` が共通コアで、
絞り込みは site.json の `app.catalogAllFq`（組織のみ。姫路は
`organization:himeji*`、高松は `organization:takamatsu`）。
API取得は既存の中継（`/proxy/api/package_search`）をそのまま使う
（中継の許可拡張は不要だった）。hubの「カタログを開く」は
各サイトの `catalog.html` へリンクする。
