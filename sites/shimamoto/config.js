/* 島本町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 島本町オープンデータマップ データセット設定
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
    "id": "f9afb3de-527c-4bba-bb48-8996c27593a2",
    "name": "塗分け用ポリゴンデータ（島本町）",
    "size": 54775,
    "url": "https://data.bodik.jp/ja/dataset/94783bb7-8c59-4957-8417-5fc0a89ccb5e/resource/f9afb3de-527c-4bba-bb48-8996c27593a2/download/mappolygon_shimamoto-cho.geojson"
   }
  ]
 }
};
