/* 氷川町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 氷川町オープンデータマップ データセット設定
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
    "id": "f24ff152-e7e9-46dd-bf7d-cf010fb30f39",
    "name": "塗分け用ポリゴンデータ",
    "size": 155088,
    "url": "https://data.bodik.jp/dataset/11b46d4e-3f76-4b3b-8769-d4fa63cdbd94/resource/f24ff152-e7e9-46dd-bf7d-cf010fb30f39/download/434680_kumamoto_hikawa.geojson"
   }
  ]
 }
};
