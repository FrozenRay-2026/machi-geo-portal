/* 北大東村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 北大東村オープンデータマップ データセット設定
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
    "id": "9f56a27b-63cb-42f9-84ec-9a0aa91e4a9e",
    "name": "塗分け用ポリゴンデータ",
    "size": 24250,
    "url": "https://data.bodik.jp/dataset/50d32a5e-caf4-46fe-8a64-7bc176725421/resource/9f56a27b-63cb-42f9-84ec-9a0aa91e4a9e/download/473588_okinawa_kitadaito.geojson"
   }
  ]
 }
};
