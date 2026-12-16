/* 能勢町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 能勢町オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "男女別人口総数及び世帯総数（平成27年国勢調査）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "d3eebfab-d482-40e8-9172-792a457a6ce7",
    "name": "塗分け用ポリゴンデータ（能勢町）",
    "size": 109280,
    "url": "https://data.bodik.jp/ja/dataset/cb25ed72-a376-424b-b570-5d2beefc7f92/resource/d3eebfab-d482-40e8-9172-792a457a6ce7/download/mappolygon_nose-cho.geojson"
   }
  ]
 }
};
