/* 徳島県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 徳島県オープンデータマップ データセット設定
   2026-12-17にカタログAPIで実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度確認済みのGeoJSONのみ登録。 */
window.DATASET_CONFIG = {
 "徳島の気温、雨量、水位 GeoJSON": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "観測所",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": 1271,
    "name": "雨量",
    "format": "GeoJSON",
    "size": 32301,
    "url": "https://opendata.pref.tokushima.lg.jp/dataset/465/resource/665/Rainfall.geojson"
   },
   {
    "id": 1301,
    "name": "気温・風速・風向",
    "format": "GeoJSON",
    "size": 1484,
    "url": "https://opendata.pref.tokushima.lg.jp/dataset/465/resource/668/RoadWeather.geojson"
   },
   {
    "id": 1302,
    "name": "水位",
    "format": "GeoJSON",
    "size": 37645,
    "url": "https://opendata.pref.tokushima.lg.jp/dataset/465/resource/669/RiverLevel.geojson"
   }
  ]
 }
};
