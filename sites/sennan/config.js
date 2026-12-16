/* 泉南市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 泉南市オープンデータマップ データセット設定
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
    "id": "1406d0f6-9faa-4f01-bf3b-fc5c2e330914",
    "name": "塗分け用ポリゴンデータ（泉南市）",
    "size": 130809,
    "url": "https://data.bodik.jp/dataset/6c3a39f2-5c40-48b1-8379-ccf63185965a/resource/1406d0f6-9faa-4f01-bf3b-fc5c2e330914/download/mappolygon_sennan-shi.geojson"
   }
  ]
 }
};
