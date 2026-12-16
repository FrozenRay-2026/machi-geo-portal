/* 南さつま市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南さつま市オープンデータマップ データセット設定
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
    "id": "5f6c694e-e0cb-42ea-b7ea-e61898de41d3",
    "name": "塗分け用ポリゴンデータ",
    "size": 743136,
    "url": "https://data.bodik.jp/dataset/550ce9f9-3d52-4c67-a456-49d59bbdc93f/resource/5f6c694e-e0cb-42ea-b7ea-e61898de41d3/download/462209_kagoshima_minamisatsuma.geojson"
   }
  ]
 }
};
