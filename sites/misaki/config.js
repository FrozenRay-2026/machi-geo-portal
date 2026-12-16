/* 岬町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 岬町オープンデータマップ データセット設定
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
    "id": "c4bcb633-0b48-4f3c-9b7a-c5ff1223f117",
    "name": "塗分け用ポリゴンデータ（岬町）",
    "size": 94003,
    "url": "https://data.bodik.jp/dataset/789e4c63-653c-4b66-aec7-43c8f2b0ed15/resource/c4bcb633-0b48-4f3c-9b7a-c5ff1223f117/download/mappolygon_misaki-cho.geojson"
   }
  ]
 }
};
