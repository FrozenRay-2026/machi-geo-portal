/* 都城市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 都城市オープンデータマップ データセット設定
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
    "id": "54e23ce8-4a5c-4ed6-bc63-6a1f66d154dc",
    "name": "塗分け用ポリゴンデータ",
    "size": 1913497,
    "url": "https://data.bodik.jp/dataset/63df8198-d431-4e76-bf6c-0f8f0e3f0d15/resource/54e23ce8-4a5c-4ed6-bc63-6a1f66d154dc/download/452025miyazakimiyakonojo.geojson"
   }
  ]
 }
};
