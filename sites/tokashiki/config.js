/* 渡嘉敷村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 渡嘉敷村オープンデータマップ データセット設定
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
    "id": "826069f8-fc4b-4616-bd70-fbfb1fde0be6",
    "name": "塗分け用ポリゴンデータ",
    "size": 82975,
    "url": "https://data.bodik.jp/dataset/417ae8ed-b0c9-49e4-9f85-48dcc5645746/resource/826069f8-fc4b-4616-bd70-fbfb1fde0be6/download/473537_okinawa_tokashiki.geojson"
   }
  ]
 }
};
