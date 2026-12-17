/* 秋田県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 秋田県オープンデータマップ データセット設定
   2026-12-17にカタログAPIで実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度確認済みのGeoJSONのみ登録。 */
window.DATASET_CONFIG = {
 "【秋田県】県の公共施設等の見える化": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "施設",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "8a09edc8-a8be-491d-9e6c-14a492684aef",
    "name": "【第１回】gsimap2025023（県有公共施設＞老朽化別）",
    "format": "GeoJSON",
    "size": 366414,
    "url": "https://ckan.pref.akita.lg.jp/dataset/66d65c60-c9b5-4924-9a29-6ee3efd41ad9/resource/8a09edc8-a8be-491d-9e6c-14a492684aef/download/gsimap2025022all.geojson"
   },
   {
    "id": "51b9bc33-0d6a-48dc-a9b6-ea581b431fcd",
    "name": "【第１回】gsimap2025023（県有公共施設＞庁舎のみ＞老朽化・規模別）",
    "format": "GeoJSON",
    "size": 83906,
    "url": "https://ckan.pref.akita.lg.jp/dataset/66d65c60-c9b5-4924-9a29-6ee3efd41ad9/resource/51b9bc33-0d6a-48dc-a9b6-ea581b431fcd/download/no02_gsimap202503_pref_age_gavament-b.geojson"
   },
   {
    "id": "72c80034-5eb6-45bc-927a-22451fa5dc1d",
    "name": "【第５回】gsimap202509集会場（県＞管理者別）.geojson",
    "format": "GeoJSON",
    "size": 16713,
    "url": "https://ckan.pref.akita.lg.jp/dataset/66d65c60-c9b5-4924-9a29-6ee3efd41ad9/resource/72c80034-5eb6-45bc-927a-22451fa5dc1d/download/gsimap202509.geojson"
   },
   {
    "id": "7e1f24d5-06e5-4b19-a019-fab92b8506ee",
    "name": "【第５回】gsimap202509集会場（県（規模＋老朽化））.geojson",
    "format": "GeoJSON",
    "size": 16713,
    "url": "https://ckan.pref.akita.lg.jp/dataset/66d65c60-c9b5-4924-9a29-6ee3efd41ad9/resource/7e1f24d5-06e5-4b19-a019-fab92b8506ee/download/gsimap202509.geojson"
   },
   {
    "id": "dbb996d8-d5c9-44e3-9a58-d0045623c693",
    "name": "【第５回】gsimap202509集会場（市町村＞管理者用）.geojson",
    "format": "GeoJSON",
    "size": 525929,
    "url": "https://ckan.pref.akita.lg.jp/dataset/66d65c60-c9b5-4924-9a29-6ee3efd41ad9/resource/dbb996d8-d5c9-44e3-9a58-d0045623c693/download/gsimap202509.geojson"
   },
   {
    "id": "bb84a148-a087-4b29-a06b-3889d60ef83a",
    "name": "【第５回】gsimap202509集会場（市町村（規模＋老朽化））.geojson",
    "format": "GeoJSON",
    "size": 525929,
    "url": "https://ckan.pref.akita.lg.jp/dataset/66d65c60-c9b5-4924-9a29-6ee3efd41ad9/resource/bb84a148-a087-4b29-a06b-3889d60ef83a/download/gsimap202509.geojson"
   }
  ]
 },
 "【秋田県】市町村別人口（令和６年4月現在）": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "施設",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "a5e3ce12-c181-433e-b86f-529cb7d0a462",
    "name": "050008_akita.geojson",
    "format": "GeoJSON",
    "size": 246720,
    "url": "https://ckan.pref.akita.lg.jp/dataset/ab2d087a-8cae-42df-9450-cec2a40d6703/resource/a5e3ce12-c181-433e-b86f-529cb7d0a462/download/050008_akita.geojson"
   }
  ]
 }
};
