/* 帯広市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 帯広市オープンデータマップ データセット設定
   2026-12-23にカタログAPIで実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度確認済みのGeoJSONのみ登録。 */
window.DATASET_CONFIG = {
 "農村地区モバイル通信状況調査【帯広市】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "point",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": 10017,
    "name": "農村地区モバイル通信状況調査",
    "format": "GeoJSON",
    "size": 9572,
    "url": "https://www.city.obihiro.hokkaido.jp/_res/projects/default_project/_page_/001/006/511/nouson4g.geojson"
   }
  ]
 }
};
