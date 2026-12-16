/* 四日市市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 四日市市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "地区別階層別人口": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "8dc9fffa-d4f1-418b-a4bb-0d84a85757e9",
    "name": "地区界.geojson",
    "size": 730706,
    "url": "https://data.bodik.jp/dataset/81166796-a9e7-4660-8b3f-9a979479a45c/resource/8dc9fffa-d4f1-418b-a4bb-0d84a85757e9/download/.geojson"
   }
  ],
  "popupHide": [
   "SHAPE_AREA",
   "SHAPE_LEN"
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "f26eeb71-4d7e-4210-ae03-d3df2f498bd2",
    "name": "塗分け用ポリゴンデータ",
    "size": 692822,
    "url": "https://data.bodik.jp/ja/dataset/45ee3f62-688a-4926-8b4e-61edc8fa3445/resource/f26eeb71-4d7e-4210-ae03-d3df2f498bd2/download/242021_mie_yokkaichi.geojson"
   }
  ]
 }
};
