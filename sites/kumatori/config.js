/* 熊取町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 熊取町オープンデータマップ データセット設定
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
    "id": "9b93c9cd-e9ec-4e3d-b88f-08b51c2d3ed1",
    "name": "塗分け用ポリゴンデータ（熊取町）",
    "size": 171250,
    "url": "https://data.bodik.jp/ja/dataset/fd97f8b1-e59f-4547-b9f2-00368ed2ca90/resource/9b93c9cd-e9ec-4e3d-b88f-08b51c2d3ed1/download/mappolygon_kumatori-cho.geojson"
   }
  ]
 }
};
