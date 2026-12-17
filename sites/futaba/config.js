/* 双葉町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 双葉町オープンデータマップ データセット設定
   2026-12-18にArcGIS HubカタログAPIで実測（件数・形式・ライセンス・地物数・サイズ）して生成。
   地図レイヤは実測確認済みのGeoJSON 21データセットを登録。 */
window.DATASET_CONFIG = {
 "避難区域等": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "区域名",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "9bd7793660a34b08836f2642a8a2996a-geojson",
    "name": "避難区域等",
    "format": "GeoJSON",
    "size": 1130130,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/9bd7793660a34b08836f2642a8a2996a/geojson?layers=0"
   }
  ]
 },
 "復興整備計画_施設": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "施設名",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "401c6ac0b7684a179e98b5826700e79f-geojson",
    "name": "復興整備計画_施設",
    "format": "GeoJSON",
    "size": 344,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/401c6ac0b7684a179e98b5826700e79f/geojson?layers=0"
   }
  ]
 },
 "都市計画公園": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "37d19c29b6d34ad8b07a1e079c835e89-geojson",
    "name": "都市計画公園",
    "format": "GeoJSON",
    "size": 27946,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/37d19c29b6d34ad8b07a1e079c835e89/geojson?layers=0"
   }
  ]
 },
 "駅前広場": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "7c05aed20caf4e99a9aa97d3ebb7c6db-geojson",
    "name": "駅前広場",
    "format": "GeoJSON",
    "size": 1006,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/7c05aed20caf4e99a9aa97d3ebb7c6db/geojson?layers=0"
   }
  ]
 },
 "一団地の復興再生拠点市街地形成施設": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "4be0bc7f869f4d5d819a37dff8dc89aa-geojson",
    "name": "一団地の復興再生拠点市街地形成施設",
    "format": "GeoJSON",
    "size": 30477,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/4be0bc7f869f4d5d819a37dff8dc89aa/geojson?layers=0"
   }
  ]
 },
 "用途地域": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "0d3ae14b3d6a4d25a6f530eaf4469c29-geojson",
    "name": "用途地域",
    "format": "GeoJSON",
    "size": 253763,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/0d3ae14b3d6a4d25a6f530eaf4469c29/geojson?layers=0"
   }
  ]
 },
 "都市計画区域": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "7e55eb8c2b794df0895e3dea7fda3d5b-geojson",
    "name": "都市計画区域",
    "format": "GeoJSON",
    "size": 52845,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/7e55eb8c2b794df0895e3dea7fda3d5b/geojson?layers=0"
   }
  ]
 },
 "町道": {
  "kind": "facility",
  "group": "交通",
  "label": null,
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "4f5a0a6e2a3c4435b607b33c52d6d82f-geojson",
    "name": "町道",
    "format": "GeoJSON",
    "size": 396276,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/4f5a0a6e2a3c4435b607b33c52d6d82f/geojson?layers=0"
   }
  ]
 },
 "ごみステーション": {
  "kind": "facility",
  "group": "自然・環境",
  "label": null,
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "6c5bc60dad344525aba74b2815004c6a-geojson",
    "name": "ごみステーション",
    "format": "GeoJSON",
    "size": 14690,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/6c5bc60dad344525aba74b2815004c6a/geojson?layers=0"
   }
  ]
 },
 "復興整備計画_路線": {
  "kind": "facility",
  "group": "交通",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "967e110cb1904e6a80711eb68648d70e-geojson",
    "name": "復興整備計画_路線",
    "format": "GeoJSON",
    "size": 58975,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/967e110cb1904e6a80711eb68648d70e/geojson?layers=0"
   }
  ]
 },
 "都市計画道路": {
  "kind": "facility",
  "group": "交通",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "adf9510963714db0ab3cc571bab44a18-geojson",
    "name": "都市計画道路",
    "format": "GeoJSON",
    "size": 59663,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/adf9510963714db0ab3cc571bab44a18/geojson?layers=0"
   }
  ]
 },
 "復興整備計画_地区別": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "854c0d959e204edc8dcb83481145b003-geojson",
    "name": "復興整備計画_地区別",
    "format": "GeoJSON",
    "size": 187080,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/854c0d959e204edc8dcb83481145b003/geojson?layers=0"
   }
  ]
 },
 "建築基準法第22条区域": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "89d74f39d49143198d68ec82b36a775c-geojson",
    "name": "建築基準法第22条区域",
    "format": "GeoJSON",
    "size": 56278,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/89d74f39d49143198d68ec82b36a775c/geojson?layers=0"
   }
  ]
 },
 "立入規制緩和区域": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "41b34904388d4de18e058ea1d328acb3-geojson",
    "name": "立入規制緩和区域",
    "format": "GeoJSON",
    "size": 122245,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/41b34904388d4de18e058ea1d328acb3/geojson?layers=0"
   }
  ]
 },
 "大字小字": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "大字名",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "ca65e8bca4aa473ca0e44a07878bf0fc-geojson",
    "name": "大字小字",
    "format": "GeoJSON",
    "size": 2632344,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/ca65e8bca4aa473ca0e44a07878bf0fc/geojson?layers=13"
   }
  ]
 },
 "大字": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "大字名",
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "2c77525a68e6410db0b9d972731f8210-geojson",
    "name": "大字",
    "format": "GeoJSON",
    "size": 670183,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/2c77525a68e6410db0b9d972731f8210/geojson?layers=7"
   }
  ]
 },
 "土砂災害警戒区域等（急傾斜地の崩壊）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "区域名",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "1a694193db8244b3af051d8f447b1c2e-geojson",
    "name": "土砂災害警戒区域等（急傾斜地の崩壊）",
    "format": "GeoJSON",
    "size": 90946,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/1a694193db8244b3af051d8f447b1c2e/geojson?layers=11"
   }
  ]
 },
 "最大浸水深": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "9591ccbfc0ca4401939bd588275dc4a2-geojson",
    "name": "最大浸水深",
    "format": "GeoJSON",
    "size": 3066099,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/9591ccbfc0ca4401939bd588275dc4a2/geojson?layers=6"
   }
  ]
 },
 "津波災害警戒区域": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "927f531660844cc2940b238af839ee5e-geojson",
    "name": "津波災害警戒区域",
    "format": "GeoJSON",
    "size": 545610,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/927f531660844cc2940b238af839ee5e/geojson?layers=5"
   }
  ]
 },
 "基準水位": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "e3c30a4af22547b0b5c5d6a71b022a5b-geojson",
    "name": "基準水位",
    "format": "GeoJSON",
    "size": 2787806,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/e3c30a4af22547b0b5c5d6a71b022a5b/geojson?layers=14"
   }
  ]
 },
 "新たな土砂災害の発生のおそれのある箇所（土石流）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "bbf34bd3b6b14ec38228ed33b6b6bae0-geojson",
    "name": "新たな土砂災害の発生のおそれのある箇所（土石流）",
    "format": "GeoJSON",
    "size": 50873,
    "url": "https://opendata-futaba-publicmap.hub.arcgis.com/api/download/v1/items/bbf34bd3b6b14ec38228ed33b6b6bae0/geojson?layers=16"
   }
  ]
 }
};
