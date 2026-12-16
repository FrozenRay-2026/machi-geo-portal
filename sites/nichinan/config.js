/* 日南市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 日南市オープンデータマップ データセット設定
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
    "id": "88069551-04a4-4553-b4c1-30bdda93359e",
    "name": "塗分け用ポリゴンデータ",
    "size": 1483347,
    "url": "https://data.bodik.jp/dataset/ee7d7d5b-8bf0-43da-aa47-b8ccf02bfd22/resource/88069551-04a4-4553-b4c1-30bdda93359e/download/452041miyazakinichinan.geojson"
   }
  ]
 }
};
