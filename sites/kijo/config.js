/* 木城町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 木城町オープンデータマップ データセット設定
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
    "id": "6f3d96dd-915a-464f-9064-c39d45a52d40",
    "name": "塗分け用ポリゴンデータ",
    "size": 86753,
    "url": "https://data.bodik.jp/ja/dataset/f747bd9e-5942-42b1-9b21-2257e4926286/resource/6f3d96dd-915a-464f-9064-c39d45a52d40/download/454044miyazakikijo.geojson"
   }
  ]
 }
};
