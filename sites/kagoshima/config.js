/* 鹿児島県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 鹿児島県オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "テスト（第一種高層住居専用地域）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "A29_005",
  "category": "A29_005",
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "aee5fff2-86af-42c9-a6c2-3d5db133cada",
    "name": "1chukoso.geojson",
    "size": 17635,
    "url": "https://data.bodik.jp/dataset/730457c8-a4f4-4b34-aec9-cad6508f0ffc/resource/aee5fff2-86af-42c9-a6c2-3d5db133cada/download/1chukoso.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "CSS_NAME",
  "category": "GST_NAME",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "97ae9987-4df7-4d7a-82ce-6e2cfc6058a7",
    "name": "塗分け用ポリゴンデータ",
    "size": 15190442,
    "url": "https://data.bodik.jp/ja/dataset/423f1515-05b6-4872-9ed5-97b69abefcf5/resource/97ae9987-4df7-4d7a-82ce-6e2cfc6058a7/download/460001_kagoshima.geojson"
   }
  ]
 }
};
