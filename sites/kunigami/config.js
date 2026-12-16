/* 国頭村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 国頭村オープンデータマップ データセット設定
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
    "id": "36a8499a-89a9-4bf8-9f4b-5ab14527db41",
    "name": "塗分け用ポリゴンデータ",
    "size": 795372,
    "url": "https://data.bodik.jp/ja/dataset/a417e870-21f6-4433-bf38-b7dce32199e4/resource/36a8499a-89a9-4bf8-9f4b-5ab14527db41/download/473014_okinawa_kunigami.geojson"
   }
  ]
 }
};
