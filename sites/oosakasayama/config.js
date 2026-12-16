/* 大阪狭山市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大阪狭山市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "男女別人口総数及び世帯総数": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "dc1252fc-6658-438f-af6f-344a1572d5c1",
    "name": "塗分け用ポリゴンデータ（大阪狭山市）",
    "size": 90115,
    "url": "https://data.bodik.jp/dataset/4dec5b2c-5438-46c0-8ad7-e55b94d282a6/resource/dc1252fc-6658-438f-af6f-344a1572d5c1/download/mappolygon_osakasayama-shi.geojson"
   }
  ]
 }
};
