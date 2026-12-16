/* 五島市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 五島市オープンデータマップ データセット設定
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
    "id": "708deefc-77da-4b68-bbcf-959130e2c3b9",
    "name": "塗分け用ポリゴンデータ",
    "size": 5360901,
    "url": "https://data.bodik.jp/dataset/17c69921-78ef-4c00-9ac9-d95f64e9e6ed/resource/708deefc-77da-4b68-bbcf-959130e2c3b9/download/422118_nagasaki_goto.geojson"
   }
  ]
 }
};
