/* 玉名市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 玉名市オープンデータマップ データセット設定
   2026-12-15にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   対象はGeoJSON保有10件全件。各データセットともGeoJSONリソースは1つだけ。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "02_指定緊急避難場所一覧(熊本県玉名市)": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": "施設の種類",
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "7152e5d8-9251-4b62-9b16-20aea42471d4",
    "name": "shelter_new.geojson",
    "size": 21665,
    "url": "https://data.bodik.jp/ja/dataset/2d6d398f-5d8c-4918-b80e-b08d7e4b931c/resource/7152e5d8-9251-4b62-9b16-20aea42471d4/download/02__shelter_new.geojson"
   }
  ]
 },
 "08_緊急輸送道路情報(熊本県玉名市)": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "路線名称",
  "category": "区分",
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "ee8c6a7f-e32f-4d09-adab-69fdc93a7c76",
    "name": "emergency_route.geojson",
    "size": 72064,
    "url": "https://data.bodik.jp/dataset/14c483d2-a4f5-4367-b934-822362993c9b/resource/ee8c6a7f-e32f-4d09-adab-69fdc93a7c76/download/emergency_route.geojson"
   }
  ],
  "popupHide": [
   "stroke",
   "stroke-opacity",
   "stroke-width"
  ]
 },
 "29_玉名市小学校校区": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "A27_004",
  "category": "A27_004",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "4eec8149-cfb0-4523-8f38-c6d8cda019c3",
    "name": "43206es.geojson",
    "size": 139831,
    "url": "https://data.bodik.jp/ja/dataset/fb481e79-4de0-42b3-afbe-9de9d6996345/resource/4eec8149-cfb0-4523-8f38-c6d8cda019c3/download/43206es.geojson"
   }
  ]
 },
 "28_玉名市中学校校区": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "A32_004",
  "category": "A32_004",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "d3fe191a-6c5b-4078-a8c7-bc87fa86e5f5",
    "name": "玉名市中学校校区",
    "size": 101814,
    "url": "https://data.bodik.jp/dataset/069eff5f-caec-49ac-9e91-e05d3511d31a/resource/d3fe191a-6c5b-4078-a8c7-bc87fa86e5f5/download/43206jh.geojson"
   }
  ]
 },
 "07_鉄道駅情報(熊本県玉名市)": {
  "kind": "facility",
  "group": "交通",
  "label": "駅名",
  "category": "路線名",
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "8c256cf3-e84f-4508-b281-55506e356fba",
    "name": "station.geojson",
    "size": 1774,
    "url": "https://data.bodik.jp/dataset/fa39256e-0349-4273-8010-661af8221b89/resource/8c256cf3-e84f-4508-b281-55506e356fba/download/station.geojson"
   }
  ]
 },
 "09_鉄道情報(熊本県玉名市)": {
  "kind": "facility",
  "group": "交通",
  "label": "路線名",
  "category": "路線名",
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "79a665f5-ceb7-41ea-8285-641a32d1d277",
    "name": "railway.geojson",
    "size": 23671,
    "url": "https://data.bodik.jp/dataset/5d375cb9-1b04-4d8b-a001-34c4b567ac6d/resource/79a665f5-ceb7-41ea-8285-641a32d1d277/download/railway.geojson"
   }
  ],
  "popupHide": [
   "stroke",
   "stroke-opacity",
   "stroke-width"
  ]
 },
 "10_公園情報(熊本県玉名市)": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "公園名",
  "category": "公園種別",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "79a47921-0a1f-4ef1-bb04-84d7e3bf5228",
    "name": "park_New.geojson",
    "size": 38454,
    "url": "https://data.bodik.jp/dataset/6ed0bbe7-d49b-4329-8f66-0c443b9ec818/resource/79a47921-0a1f-4ef1-bb04-84d7e3bf5228/download/10__park_new.geojson"
   }
  ]
 },
 "06_ランドマーク情報(熊本県玉名市)": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": "種類",
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "39da1aa9-48c7-4f25-ac33-199359be21ad",
    "name": "landmark_New.geojson",
    "size": 25399,
    "url": "https://data.bodik.jp/ja/dataset/90d3e637-cc3d-4d25-aa20-2c7f30d763bd/resource/39da1aa9-48c7-4f25-ac33-199359be21ad/download/landmark_new.geojson"
   }
  ]
 },
 "15_市県民税申告受付会場(熊本県玉名市)": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "会場",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "5eda2699-af5b-4e27-bba2-a93afae1e93d",
    "name": "TAXshinkoku.geojson",
    "size": 4244,
    "url": "https://data.bodik.jp/dataset/7ba765ea-114b-4893-8ced-d12d9c65006c/resource/5eda2699-af5b-4e27-bba2-a93afae1e93d/download/taxshinkoku.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#999999",
  "resources": [
   {
    "id": "012d85e6-3353-41df-bda0-966e74179927",
    "name": "塗分け用ポリゴンデータ",
    "size": 889570,
    "url": "https://data.bodik.jp/ja/dataset/1ef10d82-953c-4777-b762-3e1179d2c795/resource/012d85e6-3353-41df-bda0-966e74179927/download/432067_kumamoto_tamana.geojson"
   }
  ]
 }
};
