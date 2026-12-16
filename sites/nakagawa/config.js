/* 那珂川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 那珂川市オープンデータマップ データセット設定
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
    "id": "a6ef94df-8f7a-4a3d-a4d3-a56d790b5216",
    "name": "塗分け用ポリゴンデータ",
    "size": 521525,
    "url": "https://data.bodik.jp/dataset/fdb5bcf6-ab76-4ff0-9f7b-cdf1151965f7/resource/a6ef94df-8f7a-4a3d-a4d3-a56d790b5216/download/403059fukuokanakagawa.geojson"
   }
  ]
 }
};
