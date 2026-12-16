/* 京都府オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 京都府オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "GST_NAME",
  "category": "GST_NAME",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "9f4b1ee8-9bd3-43f4-a30d-c9f3d6f32129",
    "name": "塗分け用ポリゴンデータ",
    "size": 164782,
    "url": "https://data.bodik.jp/ja/dataset/838a119a-92fc-4d3c-bb64-62ebe3107d56/resource/9f4b1ee8-9bd3-43f4-a30d-c9f3d6f32129/download/260002_kyoto.geojson"
   }
  ]
 },
 "地図で見るオープンデータ用ポリゴンデータ": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "GST_NAME",
  "category": "GST_NAME",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "2d2cfc80-ca98-495c-8743-1b532dc900ff",
    "name": "塗分け用ポリゴンデータ",
    "size": 164782,
    "url": "https://data.bodik.jp/dataset/67d04838-e039-4468-83b6-ed81088f0197/resource/2d2cfc80-ca98-495c-8743-1b532dc900ff/download/260002_kyoto.geojson"
   }
  ]
 }
};
