/* 渡名喜村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 渡名喜村オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "CSS_NAME",
  "category": "GST_NAME",
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "5a5d3e2d-344f-4c6c-a5e7-94dc22ce2c6a",
    "name": "塗分け用ポリゴンデータ",
    "size": 41080,
    "url": "https://data.bodik.jp/dataset/2c4edc90-16e3-4cf9-bda0-20b0d5aed173/resource/5a5d3e2d-344f-4c6c-a5e7-94dc22ce2c6a/download/473561_okinawa_tonaki.geojson"
   }
  ]
 }
};
