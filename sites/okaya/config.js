/* 岡谷市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 岡谷市オープンデータマップ データセット設定
   2026-12-18にArcGIS HubカタログAPIで実測（件数・形式・ライセンス・地物数・サイズ）して生成。
   地図レイヤは実測確認済みのGeoJSON 6データセットを登録。 */
window.DATASET_CONFIG = {
 "AED設置場所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "施設名",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "20ddd3c74f664dc4b081d9b1164b53c2-geojson",
    "name": "AED設置場所",
    "format": "GeoJSON",
    "size": 16163,
    "url": "https://data-okaya-city.opendata.arcgis.com/api/download/v1/items/20ddd3c74f664dc4b081d9b1164b53c2/geojson?layers=0"
   }
  ]
 },
 "都市公園": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "059f047d31f14cbb9159efe37ea07b35-geojson",
    "name": "都市公園",
    "format": "GeoJSON",
    "size": 114964,
    "url": "https://data-okaya-city.opendata.arcgis.com/api/download/v1/items/059f047d31f14cbb9159efe37ea07b35/geojson?layers=0"
   }
  ]
 },
 "中学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "1ccb0506271840f8a837b786894b351c-geojson",
    "name": "中学校",
    "format": "GeoJSON",
    "size": 1321,
    "url": "https://data-okaya-city.opendata.arcgis.com/api/download/v1/items/1ccb0506271840f8a837b786894b351c/geojson?layers=0"
   }
  ]
 },
 "緊急避難場所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "4d89a71d59f94d1ab9dbce88012f75ec-geojson",
    "name": "緊急避難場所",
    "format": "GeoJSON",
    "size": 4450,
    "url": "https://data-okaya-city.opendata.arcgis.com/api/download/v1/items/4d89a71d59f94d1ab9dbce88012f75ec/geojson?layers=0"
   }
  ]
 },
 "避難所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "施設名",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "1f65035c9a214ed7a58de15df4af5aa2-geojson",
    "name": "避難所",
    "format": "GeoJSON",
    "size": 15339,
    "url": "https://data-okaya-city.opendata.arcgis.com/api/download/v1/items/1f65035c9a214ed7a58de15df4af5aa2/geojson?layers=0"
   }
  ]
 },
 "小学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": null,
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "ca88ef70c60d435a8b3adf6f95a9a6e9-geojson",
    "name": "小学校",
    "format": "GeoJSON",
    "size": 2211,
    "url": "https://data-okaya-city.opendata.arcgis.com/api/download/v1/items/ca88ef70c60d435a8b3adf6f95a9a6e9/geojson?layers=0"
   }
  ]
 }
};
