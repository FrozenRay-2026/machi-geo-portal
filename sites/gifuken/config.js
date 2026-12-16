/* 岐阜県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 岐阜県オープンデータマップ データセット設定
   2026-12-17にカタログAPIで実測（件数・形式・ライセンス）して生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   resources[].format: カタログ上の形式
   url: カタログ上の実URL。 */
window.DATASET_CONFIG = {
 "緊急輸送道路ネットワーク図": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "6043bd02-c69c-48f5-aef1-8ede7399a2a7",
    "name": "緊急輸送道路_R8.3時点",
    "format": "GeoJSON",
    "size": 9006728,
    "url": "https://gifu-opendata.pref.gifu.lg.jp/dataset/bd5586cb-4f80-4764-a698-3eed08c365f4/resource/6043bd02-c69c-48f5-aef1-8ede7399a2a7/download/kinkyuyusoudouro_r0803.geojson"
   },
   {
    "id": "ea3555bc-d9e5-40f6-a950-0a8751ccd702",
    "name": "防災拠点_R8.3時点",
    "format": "GeoJSON",
    "size": 102215,
    "url": "https://gifu-opendata.pref.gifu.lg.jp/dataset/bd5586cb-4f80-4764-a698-3eed08c365f4/resource/ea3555bc-d9e5-40f6-a950-0a8751ccd702/download/bousaikyoten_r0803utf8.geojson"
   }
  ]
 }
};
