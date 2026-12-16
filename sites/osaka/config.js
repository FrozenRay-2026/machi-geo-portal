/* 大阪府オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大阪府オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "男女別人口総数及び世帯総数（平成27年国勢調査）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "GST_NAME",
  "category": "GST_NAME",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "b4b6cf47-6b60-40a4-a46e-b3749d1ffedd",
    "name": "塗分け用ポリゴンデータ（大阪府）",
    "size": 172275,
    "url": "https://data.bodik.jp/dataset/b14b7e92-5f8c-4181-bd06-7247007740a0/resource/b4b6cf47-6b60-40a4-a46e-b3749d1ffedd/download/mappolygon_osaka-fu.geojson"
   }
  ]
 }
};
