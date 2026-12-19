/* 渋谷区オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 渋谷区オープンデータマップ データセット設定
   2026-12-19にArcGIS HubカタログAPIで実測（件数・形式・ライセンス・地物数・サイズ）して生成。
   地図レイヤは実測確認済みのGeoJSON 19データセットを登録。 */
window.DATASET_CONFIG = {
 "AED設置場所一覧": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "d8c72e8e9fbb45abbc3113902b511a91-geojson",
    "name": "AED設置場所一覧",
    "format": "GeoJSON",
    "size": 118925,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/d8c72e8e9fbb45abbc3113902b511a91/geojson?layers=0"
   }
  ]
 },
 "避難所・避難場所・一時集合場所一覧": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "95b3c58f32524641a5998fe41992467e-geojson",
    "name": "避難所・避難場所・一時集合場所一覧",
    "format": "GeoJSON",
    "size": 196021,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/95b3c58f32524641a5998fe41992467e/geojson?layers=0"
   }
  ]
 },
 "公園一覧": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "992a844b724d43f3a5fd39b30bce5d5c-geojson",
    "name": "公園一覧",
    "format": "GeoJSON",
    "size": 138766,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/992a844b724d43f3a5fd39b30bce5d5c/geojson?layers=0"
   }
  ]
 },
 "保育施設一覧": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "bb99d37082724b8a8caf16879fa0c980-geojson",
    "name": "保育施設一覧",
    "format": "GeoJSON",
    "size": 128051,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/bb99d37082724b8a8caf16879fa0c980/geojson?layers=0"
   }
  ]
 },
 "渋谷区内の出張・車いす対応の理美容室": {
  "kind": "facility",
  "group": "施設・行政",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "3ad7a1bb2c10419bb94b08142915c30f-geojson",
    "name": "渋谷区内の出張・車いす対応の理美容室",
    "format": "GeoJSON",
    "size": 50426,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/3ad7a1bb2c10419bb94b08142915c30f/geojson?layers=0"
   }
  ]
 },
 "文化財一覧": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "2672fb55ea4b419199fc3149124c2073-geojson",
    "name": "文化財一覧",
    "format": "GeoJSON",
    "size": 95002,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/2672fb55ea4b419199fc3149124c2073/geojson?layers=0"
   }
  ]
 },
 "商店会一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "ba71df3a109d421c8d433a7436992c09-geojson",
    "name": "商店会一覧",
    "format": "GeoJSON",
    "size": 39688,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/ba71df3a109d421c8d433a7436992c09/geojson?layers=0"
   }
  ]
 },
 "渋谷区の施設・事業所": {
  "kind": "facility",
  "group": "施設・行政",
  "label": null,
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "7b6a2843c05a44038c8970652270ac42-geojson",
    "name": "渋谷区の施設・事業所",
    "format": "GeoJSON",
    "size": 275131,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/7b6a2843c05a44038c8970652270ac42/geojson?layers=0"
   }
  ]
 },
 "帰宅困難者受入施設一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "37ab70d3e49a4277b2ff39e7cb3351d1-geojson",
    "name": "帰宅困難者受入施設一覧",
    "format": "GeoJSON",
    "size": 39658,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/37ab70d3e49a4277b2ff39e7cb3351d1/geojson?layers=0"
   }
  ]
 },
 "公衆無線LANアクセスポイント一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "296fb2b133554763a31c4bf071ecb958-geojson",
    "name": "公衆無線LANアクセスポイント一覧",
    "format": "GeoJSON",
    "size": 5926,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/296fb2b133554763a31c4bf071ecb958/geojson?layers=0"
   }
  ]
 },
 "防災無線の設置場所一覧": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "設置場所",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "498de492d8a147c9be70ab792906528a-geojson",
    "name": "防災無線の設置場所一覧",
    "format": "GeoJSON",
    "size": 50846,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/498de492d8a147c9be70ab792906528a/geojson?layers=0"
   }
  ]
 },
 "渋谷区 自転車走行空間マップ": {
  "kind": "facility",
  "group": "施設・行政",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "58b39360c71b4a968d33fbd4afc1e5fe-geojson",
    "name": "渋谷区 自転車走行空間マップ",
    "format": "GeoJSON",
    "size": 28036,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/58b39360c71b4a968d33fbd4afc1e5fe/geojson?layers=0"
   }
  ]
 },
 "公衆トイレ一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "648215e717374187a1c6d9ce3a7d7a10-geojson",
    "name": "公衆トイレ一覧",
    "format": "GeoJSON",
    "size": 125467,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/648215e717374187a1c6d9ce3a7d7a10/geojson?layers=0"
   }
  ]
 },
 "公共の自動車駐車場一覧": {
  "kind": "facility",
  "group": "交通",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "a7fc7817d7044654b98130fab8deea41-geojson",
    "name": "公共の自動車駐車場一覧",
    "format": "GeoJSON",
    "size": 2258,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/a7fc7817d7044654b98130fab8deea41/geojson?layers=0"
   }
  ]
 },
 "自転車・自動二輪車等駐車場一覧": {
  "kind": "facility",
  "group": "交通",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "f8b44e7c0bd540bbacb16fe41455aa97-geojson",
    "name": "自転車・自動二輪車等駐車場一覧",
    "format": "GeoJSON",
    "size": 87509,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/f8b44e7c0bd540bbacb16fe41455aa97/geojson?layers=0"
   }
  ]
 },
 "消火器の設置場所一覧": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "26be9dd36f1a4d349023bcd5d99a3b01-geojson",
    "name": "消火器の設置場所一覧",
    "format": "GeoJSON",
    "size": 1277854,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/26be9dd36f1a4d349023bcd5d99a3b01/geojson?layers=0"
   }
  ]
 },
 "クールシェアスポット": {
  "kind": "facility",
  "group": "施設・行政",
  "label": null,
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "0d485d99e77441508728878c0220480d-geojson",
    "name": "クールシェアスポット",
    "format": "GeoJSON",
    "size": 103079,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/0d485d99e77441508728878c0220480d/geojson?layers=0"
   }
  ]
 },
 "高齢者理容・美容利用券サービスの対象店舗": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "f35f91485de949219bdb4d7184ce2e8a-geojson",
    "name": "高齢者理容・美容利用券サービスの対象店舗",
    "format": "GeoJSON",
    "size": 84135,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/f35f91485de949219bdb4d7184ce2e8a/geojson?layers=0"
   }
  ]
 },
 "クーリングシェルター": {
  "kind": "facility",
  "group": "施設・行政",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "dc14d7c82cc94aacad40663fbfdaa577-geojson",
    "name": "クーリングシェルター",
    "format": "GeoJSON",
    "size": 42909,
    "url": "https://city-shibuya-data.opendata.arcgis.com/api/download/v1/items/dc14d7c82cc94aacad40663fbfdaa577/geojson?layers=0"
   }
  ]
 }
};
