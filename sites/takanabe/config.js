/* 高鍋町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 高鍋町オープンデータマップ データセット設定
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
    "id": "cdffcebf-4260-4925-a494-d2ff21fc9907",
    "name": "塗分け用ポリゴンデータ",
    "size": 390886,
    "url": "https://data.bodik.jp/dataset/9a9a9e94-c396-4562-8d4e-841edd02b40a/resource/cdffcebf-4260-4925-a494-d2ff21fc9907/download/454010_miyazaki_takanabe.geojson"
   }
  ]
 }
};
