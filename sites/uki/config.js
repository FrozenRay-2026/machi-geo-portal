/* 宇城市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宇城市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   対象はGeoJSON保有5件全件。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "宇城市_行政区別人口": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "S_NAME",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "8bbae30a-ee70-496e-8975-6dcb5a39e0dd",
    "name": "行政区塗分け用地図情報",
    "size": 5496886,
    "url": "https://data.bodik.jp/ja/dataset/f2f2e586-75c8-453a-9213-90a10104e5d8/resource/8bbae30a-ee70-496e-8975-6dcb5a39e0dd/download/432130_kumamoto_uki_gyoseiku.geojson"
   }
  ]
 },
 "宇城市_町別男女別年齢別人口": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "CSS_NAME",
  "category": "CSS_NAME",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "13a3a131-7524-4261-a441-b185f2462daf",
    "name": "宇城市_町塗分け用地図情報",
    "size": 1676396,
    "url": "https://data.bodik.jp/dataset/9c2945a9-34ed-4ac5-84a7-5b0e7df39626/resource/13a3a131-7524-4261-a441-b185f2462daf/download/432130kumamotoukicity_town.geojson"
   }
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
    "id": "7ae7b3f8-1523-4345-b1d3-eea98cc939a8",
    "name": "塗分け用ポリゴンデータ",
    "size": 325715,
    "url": "https://data.bodik.jp/dataset/96e640a9-6c66-4821-afd0-18d05d206258/resource/7ae7b3f8-1523-4345-b1d3-eea98cc939a8/download/432130_kumamoto_ukicity.geojson"
   }
  ]
 },
 "宇城市_用途地域情報": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "SAFIELD002",
  "category": "SAFIELD002",
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "b427c978-0c92-4c69-8ef5-baf3517fd8bf",
    "name": "宇城市_用途地域情報",
    "size": 107747,
    "url": "https://data.bodik.jp/ja/dataset/bcb1a1f5-102c-4964-be40-096575286228/resource/b427c978-0c92-4c69-8ef5-baf3517fd8bf/download/432130kumamotoukicity_youto2.geojson"
   }
  ]
 },
 "宇城市_都市計画区域情報": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "CSS_NAME",
  "category": "CSS_NAME",
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "4686ef2e-e5eb-4528-8efb-5ca1bc2f17b6",
    "name": "宇城市_都市計画区域情報",
    "size": 2399961,
    "url": "https://data.bodik.jp/ja/dataset/71144608-68c9-4b43-8675-ca1938bfc4ad/resource/4686ef2e-e5eb-4528-8efb-5ca1bc2f17b6/download/432130kumamotoukicity_keikaku7.geojson"
   }
  ]
 }
};
