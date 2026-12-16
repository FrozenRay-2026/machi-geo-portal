/* 日向市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 日向市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "S_NAME",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "e499ba46-4b8a-4fa2-a3a9-dc8a88bb9e3f",
    "name": "塗分け用ポリゴンデータ",
    "size": 307744,
    "url": "https://data.bodik.jp/ja/dataset/0b96ccfc-cc91-4d2e-949b-39440e96e562/resource/e499ba46-4b8a-4fa2-a3a9-dc8a88bb9e3f/download/452068miyazakihyuga.geojson"
   }
  ],
  "popupHide": [
   "PREF",
   "CITY",
   "S_AREA"
  ]
 }
};
