/* 寝屋川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 寝屋川市オープンデータマップ データセット設定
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
    "id": "7e391f0c-f027-419e-99d4-cc50a21d2b81",
    "name": "塗分け用ポリゴンデータ（寝屋川市）",
    "size": 171353,
    "url": "https://data.bodik.jp/dataset/65426a52-98c3-4bee-8619-77be9737c4d3/resource/7e391f0c-f027-419e-99d4-cc50a21d2b81/download/mappolygon_neyagawa-shi.geojson"
   }
  ]
 }
};
