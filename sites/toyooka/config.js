/* 豊岡市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 豊岡市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   対象はGeoJSON保有3件全件。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "学校区・学校一覧（小中学校）": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "ab3c7888-0861-4b7b-9b64-b1969ade326c",
    "name": "豊岡市小学校区(2025.04～)",
    "size": 1002399,
    "url": "https://data.bodik.jp/ja/dataset/4bc3a4a8-159b-4b08-9519-fac5c8805961/resource/ab3c7888-0861-4b7b-9b64-b1969ade326c/download/elementary.geojson"
   },
   {
    "id": "37c19cfd-b181-42fe-83ce-d823db6748bd",
    "name": "豊岡市中学校区(2025.04～)",
    "size": 849879,
    "url": "https://data.bodik.jp/ja/dataset/4bc3a4a8-159b-4b08-9519-fac5c8805961/resource/37c19cfd-b181-42fe-83ce-d823db6748bd/download/junior.geojson"
   }
  ],
  "popupHide": [
   "市区町村コード",
   "公立市立区分",
   "市立公立区分",
   "住所",
   "KEY_CODE",
   "layer",
   "path",
   "MEMO",
   "行政区CD",
   "行政区名",
   "統合作業"
  ]
 },
 "豊岡市行政区": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "行政区名",
  "category": "MEMO",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "d70e8a02-ec51-4bea-89aa-1d7b37a5d9bc",
    "name": "行政区エリア図",
    "size": 2419767,
    "url": "https://data.bodik.jp/ja/dataset/a6a7a7f6-33c4-452b-85ba-a89eae77db0a/resource/d70e8a02-ec51-4bea-89aa-1d7b37a5d9bc/download/gyouseiku_area.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "56e91307-e3f4-4201-b072-2902d0a09470",
    "name": "塗分け用ポリゴンデータ",
    "size": 2536046,
    "url": "https://data.bodik.jp/ja/dataset/8eb5ec70-6de7-4e91-8c69-16cc494b3c19/resource/56e91307-e3f4-4201-b072-2902d0a09470/download/282090hyogo_toyooka.geojson"
   }
  ]
 }
};
