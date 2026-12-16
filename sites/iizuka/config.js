/* 飯塚市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 飯塚市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   対象はGeoJSON保有4件全件。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "都市計画区域(平成23年度)": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "3d975563-c0b4-4c6d-9865-69c3b40e52eb",
    "name": "都市計画区域(平成23年度)",
    "size": 413480,
    "url": "https://data.bodik.jp/dataset/f23200e0-73d8-4482-90b1-8d9a2ea52eef/resource/3d975563-c0b4-4c6d-9865-69c3b40e52eb/download/26toshikeikakukuiki_h23.geojson"
   }
  ]
 },
 "都市機能誘導区域": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "区域名",
  "category": "拠点種",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "b99d8a7a-34bc-458a-91f3-ac0ae394c3f0",
    "name": "都市機能誘導区域(令和2(2020)年12月14日)",
    "size": 151338,
    "url": "https://data.bodik.jp/dataset/85e0f21b-423b-4d37-a711-026193bb13a8/resource/b99d8a7a-34bc-458a-91f3-ac0ae394c3f0/download/25toshikinouyuudoukuiki.geojson"
   }
  ]
 },
 "居住誘導区域": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "区域名",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "dcd5c062-b745-43dc-a5e5-f5deca66b2b5",
    "name": "居住誘導区域(令和2(2020)年12月14日)",
    "size": 251523,
    "url": "https://data.bodik.jp/ja/dataset/5e466c76-5446-4238-859c-3ffa6777d771/resource/dcd5c062-b745-43dc-a5e5-f5deca66b2b5/download/24izyuuyuudoukuiki.geojson"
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
    "id": "1b0abc88-2855-4394-bd6d-57e602d3f683",
    "name": "塗分け用ポリゴンデータ",
    "size": 1244106,
    "url": "https://data.bodik.jp/ja/dataset/89203251-29c8-42bc-8660-1a381697ea49/resource/1b0abc88-2855-4394-bd6d-57e602d3f683/download/402052_fukuoka_iizuka.geojson"
   }
  ]
 }
};
