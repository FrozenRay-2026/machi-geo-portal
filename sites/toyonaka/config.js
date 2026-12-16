/* 豊中市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 豊中市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   対象はGeoJSON保有4件全件。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "自治会エリア（豊中市）": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "JICHIKAI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "4228cc50-f1d0-4a52-a51e-b12a18ac070e",
    "name": "自治会エリア",
    "size": 559281,
    "url": "https://data.bodik.jp/ja/dataset/0fa1fcfb-c3df-42b7-b87c-de456ce4f17c/resource/4228cc50-f1d0-4a52-a51e-b12a18ac070e/download/jichikai.geojson"
   }
  ],
  "popupHide": [
   "FID",
   "KEYCODE",
   "Memo"
  ]
 },
 "投票区（豊中市）": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "投票区",
  "category": "投票区",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "a4dab06d-4098-4981-bf96-57cd0ccc3612",
    "name": "投票区",
    "size": 465739,
    "url": "https://data.bodik.jp/ja/dataset/00382206-53e1-47ac-97cd-4ca7acb14816/resource/a4dab06d-4098-4981-bf96-57cd0ccc3612/download/272035_tohyoku.geojson"
   }
  ],
  "popupHide": [
   "OBJECTID",
   "KEYCODE",
   "AREA",
   "Shape_Length",
   "Shape_Area"
  ]
 },
 "中学校区（豊中市）": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "校区名",
  "category": "校区名",
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "47110acd-59a3-44a0-9fc6-142973ecc8bb",
    "name": "中学校区",
    "size": 332900,
    "url": "https://data.bodik.jp/dataset/ce4a5368-f744-41b9-8093-86d654fa0180/resource/47110acd-59a3-44a0-9fc6-142973ecc8bb/download/272035_chugakkoku.geojson"
   }
  ],
  "popupHide": [
   "OBJECTID",
   "KEYCODE",
   "Shape_Length",
   "Shape_Area"
  ]
 },
 "小学校区（豊中市）": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "校区名",
  "category": "校区名",
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "091aa920-cb0f-4a89-aaa2-0cd77c3ea5d4",
    "name": "小学校区",
    "size": 611631,
    "url": "https://data.bodik.jp/ja/dataset/04b08326-b98e-4bfc-b34c-a15547507c99/resource/091aa920-cb0f-4a89-aaa2-0cd77c3ea5d4/download/272035_shogakkoku.geojson"
   }
  ],
  "popupHide": [
   "OBJECTID",
   "KEYCODE",
   "Shape_Length",
   "Shape_Area"
  ]
 }
};
