/* 阿波市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 阿波市オープンデータマップ データセット設定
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
    "id": "793976d4-bbe0-4570-a9b9-61d76c7d782c",
    "name": "塗分け用ポリゴンデータ",
    "size": 773648,
    "url": "https://data.bodik.jp/ja/dataset/3351721a-9e2f-419b-b146-5f8b033c5e07/resource/793976d4-bbe0-4570-a9b9-61d76c7d782c/download/h27ka0136206.geojson"
   }
  ]
 }
};
