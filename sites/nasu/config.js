/* 那須町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 那須町オープンデータマップ データセット設定
   2026-12-17にカタログAPI（CKAN package_search）で実測（件数・形式・ライセンス）して生成。
   地図レイヤは実測確認済みのGeoJSON 7データセットを登録。 */
window.DATASET_CONFIG = {
 "【那須町】小・中学校総覧": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "4c8d3cf5-a05a-4e0c-8101-a8d2beb77dbd",
    "name": "小・中学校総覧（那須町統計書 令和7年版）",
    "format": "GeoJSON",
    "size": 4902,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/b566f8fb-841a-4508-8b70-bad677caff7a/0940721111022025.json"
   }
  ]
 },
 "【那須町】幼稚園・認定こども園": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "園名",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "9e22e82c-f64f-4b8f-9cbe-cc03fa0140a1",
    "name": "幼稚園・認定こども園（那須町統計書 令和7年版）",
    "format": "GeoJSON",
    "size": 1063,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/f696d043-96dc-4d59-b2be-3f5c0067caf0/0940721111012025.json"
   }
  ]
 },
 "【那須町】町民バス停留所": {
  "kind": "facility",
  "group": "交通",
  "label": "停留所名",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "7b1c7ac4-4da0-4edc-8dc2-b6f56787ad45",
    "name": "追分・黒磯駅線停留所",
    "format": "GeoJSON",
    "size": 14871,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/7b1c7ac4-4da0-4edc-8dc2-b6f56787ad45/094072040201.json"
   },
   {
    "id": "64a52ff7-9f3f-481c-a83d-22caf2fdbef2",
    "name": "湯本線停留所",
    "format": "GeoJSON",
    "size": 13700,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/64a52ff7-9f3f-481c-a83d-22caf2fdbef2/094072040202.json"
   }
  ]
 },
 "【那須町】指定避難所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "d07e787c-455f-42de-9aa1-7b5c9dfe574a",
    "name": "指定避難所",
    "format": "GeoJSON",
    "size": 59240,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/d07e787c-455f-42de-9aa1-7b5c9dfe574a/094072020101.json"
   }
  ]
 },
 "【那須町】生活関連施設": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "aefe565c-0152-435a-a0d6-91f246219b5b",
    "name": "生活関連施設",
    "format": "GeoJSON",
    "size": 1275,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/5eaf11f4-ee8a-479f-a2ca-28807973c386/094072011401.json"
   }
  ]
 },
 "【那須町】ごみ処理施設": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "c32f4ee1-f8d7-40af-8e94-67eb86b99c81",
    "name": "ごみ処理施設",
    "format": "GeoJSON",
    "size": 1164,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/ea5c442e-8a48-4964-9f72-3ccc7c6ad310/094072011501.json"
   }
  ]
 },
 "【那須町】スポーツ施設": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "e1ab54a9-043d-445c-8559-8ce68e043c65",
    "name": "スポーツ施設",
    "format": "GeoJSON",
    "size": 6306,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/e1987c82-5123-41b8-bfae-2c5de3cf11e1/094072010701.json"
   }
  ]
 }
};
