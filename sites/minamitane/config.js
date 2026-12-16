/* 南種子町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南種子町オープンデータマップ データセット設定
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
    "id": "9a4d692a-7f94-4f2c-8847-99787303fd85",
    "name": "塗分け用ポリゴンデータ",
    "size": 740363,
    "url": "https://data.bodik.jp/dataset/e87975dc-e5ea-4142-9f9d-0b52d173c2ee/resource/9a4d692a-7f94-4f2c-8847-99787303fd85/download/465020_kagoshima_minamitane.geojson"
   }
  ]
 }
};
