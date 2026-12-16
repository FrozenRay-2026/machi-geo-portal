/* 和泉市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 和泉市オープンデータマップ データセット設定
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
    "id": "d3a8c861-50a1-45e5-8a5b-177ae6c53132",
    "name": "塗分け用ポリゴンデータ（和泉市）",
    "size": 297455,
    "url": "https://data.bodik.jp/ja/dataset/04dc6bbf-d204-4f0b-a018-f73063f17678/resource/d3a8c861-50a1-45e5-8a5b-177ae6c53132/download/mappolygon_izumi-shi.geojson"
   }
  ]
 }
};
