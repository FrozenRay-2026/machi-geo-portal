/* 霧島市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 霧島市オープンデータマップ データセット設定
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
    "id": "70699083-080e-4555-9696-9622ad7f3f5d",
    "name": "塗分け用ポリゴンデータ",
    "size": 2158236,
    "url": "https://data.bodik.jp/dataset/07f01cbe-a547-4e6e-b310-169eaa354158/resource/70699083-080e-4555-9696-9622ad7f3f5d/download/462187_kagoshima_kirishima.geojson"
   }
  ]
 }
};
