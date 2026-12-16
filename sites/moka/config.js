/* 真岡市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 真岡市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "都市機能誘導区域": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "列名",
  "category": "列名",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "bbe25f0f-722e-47bb-a82d-fd31053ec7af",
    "name": "都市機能誘導区域.geojson",
    "size": 14926,
    "url": "https://data.bodik.jp/ja/dataset/164f457e-58a1-4d7a-bb2d-e729c60e1daf/resource/bbe25f0f-722e-47bb-a82d-fd31053ec7af/download/.geojson"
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
    "id": "7e6a9c8e-da72-45bf-ba23-ca72d82298c2",
    "name": "塗分け用ポリゴンデータ",
    "size": 238573,
    "url": "https://data.bodik.jp/ja/dataset/f5f134d8-1363-449c-affa-14dc71fc5ab7/resource/7e6a9c8e-da72-45bf-ba23-ca72d82298c2/download/092096_tochigi_moka.geojson"
   }
  ]
 }
};
