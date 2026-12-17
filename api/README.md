# まちジオポータルAPI

自治体オープンデータのメタデータを、**分野（統一11分類）→シリーズ→データセット**の
階層付きで配信するAPI。個人運営・非公式で、自治体とは無関係。

- API: https://machi-geo-portal-api.chaton-rw.workers.dev/
- ポータル: https://open-data-map-hub.pages.dev/
- データ本体は複製・保存しない。索引はメタデータのみで、
  リソースURLは公開先をそのまま返す。利用者は公開先から直接取得する。
- 各データセットのライセンスはレスポンスの `license_title` を確認し、
  公開先の条件に従うこと。

## エンドポイント

| 用途 | URL |
|---|---|
| ドキュメント（JSON） | `GET /` |
| 自治体一覧 | `GET /api/v1/municipalities?pref=大分県&q=市` |
| 自治体詳細 | `GET /api/v1/municipalities/oita` |
| 横断検索 | `GET /api/v1/search?q=AED&format=GeoJSON&field=防災・安全&municipality=oita&rows=20&start=0` |
| 分野一覧・件数 | `GET /api/v1/fields` |
| シリーズ一覧 | `GET /api/v1/series?municipality=oita&field=防災・安全` |
| CKAN互換検索 | `GET /api/3/action/package_search?q=AED&fq=res_format:GeoJSON&rows=20` |
| CKAN互換詳細 | `GET /api/3/action/package_show?id=<id>&municipality=oita` |
| CKAN互換組織一覧 | `GET /api/3/action/organization_list?all_fields=true` |
| CKAN互換グループ一覧 | `GET /api/3/action/group_list?all_fields=true` |

検索パラメータ（`/api/v1/search`）:

- `q`: キーワード（空白区切りAND、表記ゆれ正規化あり）
- `format`: 形式（GeoJSON, CSV, SHP, FGB等。カンマ区切り複数可）
- `field`: 分野（統一11分類。カンマ区切り複数可）
- `municipality`: 自治体キー／自治体名／自治体コード（カンマ区切り複数可）
- `pref`: 都道府県名（カンマ区切り複数可）
- `series`: シリーズ名（完全一致）
- `map=1`: 地図データ（GeoJSON/KML/KMZ/SHP/GML/FGB）を持つものだけ
- `rows`: 取得件数（最大1000、既定20）、`start`: 開始位置
- `sort`: `metadata_modified desc`（既定）/ `metadata_modified asc` / `title asc` / `title desc`

CKAN互換 `package_search` の `fq` は `res_format:` / `organization:`（自治体キー）/
`groups:`（分野）/ `series:` / `prefecture:` に対応する。
QGISプラグイン「CKAN-Browser」のカスタムサーバーに
`https://machi-geo-portal-api.chaton-rw.workers.dev` を登録すると
全自治体横断検索できる想定（実QGISでの確認は別途）。

レスポンスの各データセットには階層情報が付く:
`/api/v1/search` は `field` / `series` / `municipality` 等、
CKAN互換は `groups`（分野）・`extras`・`machi_geo` に同じ情報を持つ。

## 構成

- Cloudflare Workers（`api/worker.js`）＋ KV（索引 `machi-geo-portal-api-index`）
- D1は現行APIトークンに権限が無く（401）、KVで代替している。
  無料枠内（Workers 10万リクエスト/日、KV読み取り10万/日・書き込み1,000/日・1GB）。
- 索引キー: `meta` / `municipalities` / `search-index` / `series` / `ds/<自治体キー>`

## 索引の更新

```bash
cd ~/workspace/himeji-webgis
node api/collect.mjs          # 全カタログからメタデータ収集＋階層付け（数分〜十数分）
python3 api/deploy.py index   # 変更分だけKVへ投入
python3 api/deploy.py worker  # Worker公開（コード変更時のみ）
```

- 分野・シリーズ判定は `common/catalog.js` のロジックを抽出して使うため、
  サイト表示とAPIで分類がずれない。
- KV書き込みは変更分のみ（ハッシュ比較）。自治体追加時は
  新規自治体分＋共通索引だけが書かれる。
- 定期更新は1日1回を想定（収集は公式カタログへの負荷を抑えるため
  カタログ単位にまとめ、同時実行4・ページ間隔あり）。
