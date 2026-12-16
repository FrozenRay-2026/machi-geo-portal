/* 座間味村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 座間味村オープンデータマップ データセット設定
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
    "id": "c4c47557-5229-4571-aef8-bd0b914f1c7a",
    "name": "塗分け用ポリゴンデータ",
    "size": 155089,
    "url": "https://data.bodik.jp/dataset/c40d562d-63ed-4c95-a9c7-448394966684/resource/c4c47557-5229-4571-aef8-bd0b914f1c7a/download/473545_okinawa_zamami.geojson"
   }
  ]
 }
};
