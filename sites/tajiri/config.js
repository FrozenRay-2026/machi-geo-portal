/* 田尻町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 田尻町オープンデータマップ データセット設定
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
    "id": "6c0a158f-0e9e-4915-8eeb-e7b9fe7d1322",
    "name": "塗分け用ポリゴンデータ（田尻町）",
    "size": 9946,
    "url": "https://data.bodik.jp/dataset/9213ed6f-5f97-4b9e-8fd1-0a169636abf5/resource/6c0a158f-0e9e-4915-8eeb-e7b9fe7d1322/download/mappolygon_tajiri-cho.geojson"
   }
  ]
 }
};
