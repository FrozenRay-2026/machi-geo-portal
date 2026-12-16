/* 阿久根市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 阿久根市オープンデータマップ データセット設定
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
    "id": "6f2c3910-f3ff-475f-8206-7db4b33ad77f",
    "name": "塗分け用ポリゴンデータ",
    "size": 544670,
    "url": "https://data.bodik.jp/dataset/b47d1fdf-d465-4146-9046-73d7d567cc69/resource/6f2c3910-f3ff-475f-8206-7db4b33ad77f/download/462063_kagoshima_akune.geojson"
   }
  ]
 }
};
