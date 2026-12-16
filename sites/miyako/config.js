/* みやこ町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* みやこ町オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "09972c48-a2cc-465b-a255-47c4532646df",
    "name": "塗分け用ポリゴンデータ",
    "size": 544172,
    "url": "https://data.bodik.jp/ja/dataset/a7dfd645-c429-4b6d-a51f-32cdc82b65eb/resource/09972c48-a2cc-465b-a255-47c4532646df/download/406252fukuokamiyako.geojson"
   }
  ]
 }
};
