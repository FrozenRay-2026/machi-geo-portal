/* 多良間村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 多良間村オープンデータマップ データセット設定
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
    "id": "0e6f31d4-d732-4fe6-a099-c6004cf09d77",
    "name": "塗分け用ポリゴンデータ",
    "size": 25544,
    "url": "https://data.bodik.jp/dataset/657280d5-8bbc-4eed-aa96-b62574770043/resource/0e6f31d4-d732-4fe6-a099-c6004cf09d77/download/473758_okinawa_tarama.geojson"
   }
  ]
 }
};
