/* 宜野湾市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宜野湾市オープンデータマップ データセット設定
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
    "id": "7783a57d-73c1-4141-b6c4-f9ee6375881b",
    "name": "塗分け用ポリゴンデータ",
    "size": 316503,
    "url": "https://data.bodik.jp/dataset/a5f20ac5-5451-4b5b-80ed-a62cffdd3091/resource/7783a57d-73c1-4141-b6c4-f9ee6375881b/download/472051_okinawa_ginowan.geojson"
   }
  ]
 }
};
