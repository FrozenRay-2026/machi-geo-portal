/* 門真市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 門真市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "【門真市】男女別人口総数及び世帯総数（国勢調査）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "ed213fc4-826e-4609-8c2f-6387b7d177f0",
    "name": "塗分け用ポリゴンデータ（門真市）",
    "size": 58375,
    "url": "https://data.bodik.jp/dataset/186cc6cc-3928-4a8d-80c4-7cb031eb8fee/resource/ed213fc4-826e-4609-8c2f-6387b7d177f0/download/mappolygon_kadoma-shi.geojson"
   }
  ]
 }
};
