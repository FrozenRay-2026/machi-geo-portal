/* 和歌山市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 和歌山市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "025_42地区概略ポリゴン_和歌山市": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "地区名",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "467c361a-a155-4ab7-91cc-f2dce9110a61",
    "name": "42地区概略ポリゴン_GeoJSON",
    "size": 685877,
    "url": "https://data.bodik.jp/ja/dataset/5a5396a1-2cd2-469a-8683-a32d89c98a7d/resource/467c361a-a155-4ab7-91cc-f2dce9110a61/download/302015_42districts_overview.geojson"
   }
  ],
  "popupHide": [
   "コード"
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
    "id": "fc489f64-daa1-45ab-a986-209b6d8e15f8",
    "name": "塗分け用ポリゴンデータ",
    "size": 715788,
    "url": "https://data.bodik.jp/ja/dataset/987ee491-5bf3-43ea-b9a3-44a22ced00bf/resource/fc489f64-daa1-45ab-a986-209b6d8e15f8/download/302015_wakayama_wakayama.geojson"
   }
  ]
 }
};
