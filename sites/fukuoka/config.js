/* 福岡県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 福岡県オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット（市町村別）行政区": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "CSS_NAME",
  "category": "GST_NAME",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "0d041d81-2f25-432a-9d91-e66a29ad4b5e",
    "name": "ポリゴン（市町村別）行政区",
    "size": 8088436,
    "url": "https://data.bodik.jp/ja/dataset/5918afe3-7651-47a4-bd31-836c2ab7ba64/resource/0d041d81-2f25-432a-9d91-e66a29ad4b5e/download/400009fukuokagyoseikuari.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット（市町村別）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "CSS_NAME",
  "category": "GST_NAME",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "ce637c21-4965-448a-abc3-55abf8b0e898",
    "name": "ポリゴン（市町村別）",
    "size": 7665907,
    "url": "https://data.bodik.jp/dataset/8ecf8794-fdf9-41ab-83db-192da8cf1790/resource/ce637c21-4965-448a-abc3-55abf8b0e898/download/400009fukuokagyoseikunashi.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット（15圏域）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "KENIKI_NAM",
  "category": "KENIKI_NAM",
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "9724ee5f-f7fa-499b-b050-5eb34a98c915",
    "name": "ポリゴン（15圏域）",
    "size": 5019957,
    "url": "https://data.bodik.jp/ja/dataset/c302fde9-db33-4eaa-bb87-fc5e3a06d9c7/resource/9724ee5f-f7fa-499b-b050-5eb34a98c915/download/400009fukuokakeniki.geojson"
   }
  ]
 }
};
