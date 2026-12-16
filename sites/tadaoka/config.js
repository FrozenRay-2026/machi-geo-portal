/* 忠岡町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 忠岡町オープンデータマップ データセット設定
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
    "id": "e7ca16a0-1289-4ce7-8dce-c322840f79bf",
    "name": "塗分け用ポリゴンデータ（忠岡町）",
    "size": 21176,
    "url": "https://data.bodik.jp/ja/dataset/a6ec14a0-0b23-437d-b476-0ee8858970c4/resource/e7ca16a0-1289-4ce7-8dce-c322840f79bf/download/mappolygon_tadaoka-cho.geojson"
   }
  ]
 }
};
