/* 枚方市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 枚方市オープンデータマップ データセット設定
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
    "id": "8416e4c8-3d85-469f-a438-3a3c6786fe2d",
    "name": "塗分け用ポリゴンデータ（枚方市）",
    "size": 425790,
    "url": "https://data.bodik.jp/ja/dataset/0b6df60f-ae0f-4909-b722-790551e56390/resource/8416e4c8-3d85-469f-a438-3a3c6786fe2d/download/mappolygon_hirakata-shi.geojson"
   }
  ]
 }
};
