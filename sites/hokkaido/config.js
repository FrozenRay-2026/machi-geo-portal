/* 北海道オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 北海道オープンデータマップ データセット設定
   2026-12-17にカタログAPIで実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度確認済みのGeoJSONのみ登録。 */
window.DATASET_CONFIG = {
 "山地災害危険地区【北海道】": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "地区名",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "6402e7d9-b75d-4f6f-88bd-a6043dab2f6b",
    "name": "地すべり危険地区（Geojson）",
    "format": "GeoJSON",
    "size": 718115,
    "url": "https://ckan.hoda.jp/dataset/ba899a93-3c0b-4529-b6c9-fbfa956afbca/resource/6402e7d9-b75d-4f6f-88bd-a6043dab2f6b/download/hokkaido_jisuberi_kiken.geojson"
   },
   {
    "id": "cf1738a1-a013-4d3d-962a-426df7e563f9",
    "name": "崩壊土砂流出危険地区（Geojson）",
    "format": "GeoJSON",
    "size": 11170546,
    "url": "https://ckan.hoda.jp/dataset/ba899a93-3c0b-4529-b6c9-fbfa956afbca/resource/cf1738a1-a013-4d3d-962a-426df7e563f9/download/hokkaido_keiryu_kiken.geojson"
   },
   {
    "id": "f8cb1f4a-2422-40e5-b342-af90bbeda66d",
    "name": "山腹崩壊危険地区（Geojson）",
    "format": "GeoJSON",
    "size": 3356353,
    "url": "https://ckan.hoda.jp/dataset/ba899a93-3c0b-4529-b6c9-fbfa956afbca/resource/f8cb1f4a-2422-40e5-b342-af90bbeda66d/download/hokkaido_sanpuku_kiken.geojson"
   }
  ]
 },
 "地域メッシュ2次メッシュ（約10km）北海道のみ【北海道】": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "NAME",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "589bc2c7-3695-4900-868b-28222b16d878",
    "name": "2次メッシュ_北海道",
    "format": "GeoJSON",
    "size": 436118,
    "url": "https://ckan.hoda.jp/dataset/e345ee2f-8e72-46bd-bb18-1fb3eaf8686a/resource/589bc2c7-3695-4900-868b-28222b16d878/download/mesh2_hokkaido.geojson"
   }
  ]
 }
};
