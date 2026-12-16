/* 松原市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 松原市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "地域・年齢別人口": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "91b5c063-5af6-4f94-851e-210d96f040ee",
    "name": "塗分け用ポリゴンデータ（松原市）",
    "size": 124393,
    "url": "https://data.bodik.jp/ja/dataset/69fcac19-a824-4550-938a-c8504441125d/resource/91b5c063-5af6-4f94-851e-210d96f040ee/download/mappolygon_matsubara-shi.geojson"
   }
  ]
 },
 "男女別人口総数及び世帯総数（令和2年国勢調査）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "9b3f3988-6004-401e-8d1f-adb546565700",
    "name": "塗分け用ポリゴンデータ（松原市）",
    "size": 124393,
    "url": "https://data.bodik.jp/ja/dataset/154a50aa-206d-4deb-bd16-10888a1b722e/resource/9b3f3988-6004-401e-8d1f-adb546565700/download/mappolygon_matsubara-shi.geojson"
   }
  ]
 },
 "男女別人口総数及び世帯総数（平成27年国勢調査）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "d9bc2357-9cb1-4c9b-8545-f8e1742467bc",
    "name": "塗分け用ポリゴンデータ（松原市）",
    "size": 124393,
    "url": "https://data.bodik.jp/dataset/f9e6aab3-00e5-44c3-993f-d0c6105d2f2c/resource/d9bc2357-9cb1-4c9b-8545-f8e1742467bc/download/mappolygon_matsubara-shi.geojson"
   }
  ]
 }
};
