/* 鹿屋市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 鹿屋市オープンデータマップ データセット設定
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
    "id": "061f48ea-6d3d-4cdc-a9ee-1c931b82b66f",
    "name": "塗分け用ポリゴンデータ",
    "size": 1335612,
    "url": "https://data.bodik.jp/ja/dataset/f4db6ca3-44ad-4ef3-abe7-45ef1234b511/resource/061f48ea-6d3d-4cdc-a9ee-1c931b82b66f/download/462039kagoshimakanoya.geojson"
   }
  ]
 }
};
