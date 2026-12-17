/* 弥彦村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 弥彦村オープンデータマップ データセット設定
   2026-12-18にArcGIS HubカタログAPIで実測（件数・形式・ライセンス・地物数・サイズ）して生成。
   地図レイヤは実測確認済みのGeoJSON 13データセットを登録。 */
window.DATASET_CONFIG = {
 "指定緊急避難場所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "4a288331bd7a4a05b2c6fd10fa27363e-geojson",
    "name": "指定緊急避難場所",
    "format": "GeoJSON",
    "size": 19741,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/指定緊急避難場所/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "介護サービス事業所": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "0741b3d023c0438293ae86d9ab5be4b1-geojson",
    "name": "介護サービス事業所",
    "format": "GeoJSON",
    "size": 5440,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/介護サービス事業所/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "観光施設": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "4075452e68ed4651bbb612b936b7406e-geojson",
    "name": "観光施設",
    "format": "GeoJSON",
    "size": 24772,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/観光施設/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "地域_年齢別人口": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "2ce7741492724ebb8c9766273a795e07-geojson",
    "name": "地域_年齢別人口",
    "format": "GeoJSON",
    "size": 137935,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/地域_年齢別人口/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "公衆無線LANアクセスポイント": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "8ad76ec5b1b14933919d043f2c6ddfe7-geojson",
    "name": "公衆無線LANアクセスポイント",
    "format": "GeoJSON",
    "size": 10063,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/公衆無線LANアクセスポイント/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "医療機関": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "f1c6bb859f7d45d1ab8291180b66b629-geojson",
    "name": "医療機関",
    "format": "GeoJSON",
    "size": 4019,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/医療機関/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "AED設置箇所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "ccc36adb9a73454dac448b1b33560fcb-geojson",
    "name": "AED設置箇所",
    "format": "GeoJSON",
    "size": 14415,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/AED設置箇所/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "子育て施設": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "b9f53ca30ad6452383201eefd2168a9b-geojson",
    "name": "子育て施設",
    "format": "GeoJSON",
    "size": 7114,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/子育て施設/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "公共施設": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "053617228ffc4738a0bcd998c0393530-geojson",
    "name": "公共施設",
    "format": "GeoJSON",
    "size": 14232,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/公共施設/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "文化財": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "b3cf1bc7ce14450f96f0fdd094fd3469-geojson",
    "name": "文化財",
    "format": "GeoJSON",
    "size": 57913,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/文化財/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "イベント": {
  "kind": "facility",
  "group": "観光・文化",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "0f1f4572376744478eded30451f875da-geojson",
    "name": "イベント",
    "format": "GeoJSON",
    "size": 6322,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/イベント/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "公衆トイレ": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "e9dafad6eca84807a92e83eef369ac81-geojson",
    "name": "公衆トイレ",
    "format": "GeoJSON",
    "size": 7297,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/公衆トイレ/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 },
 "消防水利施設": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "78369e571e9c47449635d3571a2fe006-geojson",
    "name": "消防水利施設",
    "format": "GeoJSON",
    "size": 170740,
    "url": "https://services7.arcgis.com/7mXnSlMYnMxBsiQb/arcgis/rest/services/消防水利施設/FeatureServer/0/query?where=1%3D1&outFields=*&outSR=4326&f=geojson"
   }
  ]
 }
};
