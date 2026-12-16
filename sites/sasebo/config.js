/* 佐世保市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 佐世保市オープンデータマップ データセット設定
   2026-12-15にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   対象はGeoJSON保有8件全件。各データセットとも最新のGeoJSONだけを対象とする
   （投票所2件は2026年2月選挙版、犬猫は2024年狂犬病予防接種会場）。
   地区自治協議会・町内会は町内会ポリゴンと町内会名称ポイントの2リソース。
   自治協議会ポリゴンは町内会ポリゴンと同一ファイル（実測で一致）のため出さない。
   label: ポップアップ見出しに使う属性（配列は優先順）
   category / resourceCategory: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "（選挙）期日前投票所マップ（佐世保市）": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "期日前投票所",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "9cbc4e61-d57c-462b-b5bc-00b095256e53",
    "name": "期日前投票所_2026_02_衆議院選挙、県知事選挙、県議補欠選挙.geojson",
    "size": 8934,
    "url": "https://data.bodik.jp/ja/dataset/5a86065f-e45a-4296-a51f-ec066f3fe92f/resource/9cbc4e61-d57c-462b-b5bc-00b095256e53/download/2026_02_kijitsumae.geojson"
   }
  ]
 },
 "（選挙）当日投票所マップ（佐世保市）": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "146b4bff-4cb7-492d-b490-3f5d7befd2ed",
    "name": "当日投票所_2026_02_衆議院選挙、県知事選挙、県議補欠選挙.geojson",
    "size": 43149,
    "url": "https://data.bodik.jp/ja/dataset/78c83ae4-1448-4ce0-90f3-08e716a7e580/resource/146b4bff-4cb7-492d-b490-3f5d7befd2ed/download/2026_02_tojitsu.geojson"
   }
  ]
 },
 "給水スポット（佐世保市）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": "施設属性_外部属性",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "e87cb5cf-310a-4a53-9007-65096e1a4785",
    "name": "佐世保市給水スポット情報",
    "size": 48377,
    "url": "https://data.bodik.jp/dataset/20755585-3b2d-4715-b457-b37e2a32cea3/resource/e87cb5cf-310a-4a53-9007-65096e1a4785/download/202507_kyusui-.geojson"
   }
  ]
 },
 "犬猫の飼い主支援マップ（佐世保市）": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "64a6418a-29ce-4fb9-8504-4e981d6d2a2a",
    "name": "2024狂犬病予防接種会場.geojson",
    "size": 20510,
    "url": "https://data.bodik.jp/ja/dataset/4d6ca9dd-12c1-4be1-bce8-8ee32c01fbaa/resource/64a6418a-29ce-4fb9-8504-4e981d6d2a2a/download/35_1634.geojson"
   }
  ]
 },
 "佐世保市地区自治協議会・町内会マップ": {
  "kind": "facility",
  "group": "まちづくり",
  "label": [
   "NAME",
   "町内会名"
  ],
  "category": null,
  "baseColor": "#D55E00",
  "resourceCategory": {
   "2024年1月更新_佐世保市町内会ポリゴンデータ等": "地区自治協"
  },
  "resources": [
   {
    "id": "9a3d8797-b181-4847-8361-cb2001067d56",
    "name": "2024年1月更新_佐世保市町内会ポリゴンデータ等",
    "size": 5947291,
    "url": "https://data.bodik.jp/ja/dataset/c8057a23-09e0-49e0-9970-2ce6f3d9cf6d/resource/9a3d8797-b181-4847-8361-cb2001067d56/download/_utf8.geojson"
   },
   {
    "id": "28b664cc-cfde-40ca-8fe2-8cd1eaa30efe",
    "name": "2024年1月更新_佐世保市町内会名称ポイントデータ等",
    "size": 98865,
    "url": "https://data.bodik.jp/ja/dataset/c8057a23-09e0-49e0-9970-2ce6f3d9cf6d/resource/28b664cc-cfde-40ca-8fe2-8cd1eaa30efe/download/.geojson"
   }
  ]
 },
 "佐世保市内の公園": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名前",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "939e8e4e-29df-41f7-abe6-90ad1954c912",
    "name": "公園トイレ設置個所ポイントデータ(geojson)2023年12月時点",
    "size": 38026,
    "url": "https://data.bodik.jp/ja/dataset/5f6c82a5-c140-4079-9183-edde8dea641f/resource/939e8e4e-29df-41f7-abe6-90ad1954c912/download/toire_4_4326wgs84.geojson"
   }
  ]
 },
 "認知症カフェ位置情報": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "a2261ecd-4e0f-4f54-bd51-c06040cfb3e3",
    "name": "認知症カフェ位置情報",
    "size": 1935,
    "url": "https://data.bodik.jp/ja/dataset/29c2d3fc-6a61-4650-b3f4-26501790bfc2/resource/a2261ecd-4e0f-4f54-bd51-c06040cfb3e3/download/epsg4326_wgs84.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット（佐世保市）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#999999",
  "resources": [
   {
    "id": "add2821e-e74e-4d9b-af10-e2339c4d307d",
    "name": "塗分け用ポリゴンデータ",
    "size": 7708576,
    "url": "https://data.bodik.jp/ja/dataset/26df0ba2-29ef-40f7-bb5a-5d4d8dac860a/resource/add2821e-e74e-4d9b-af10-e2339c4d307d/download/422029nagasakisasebo.geojson"
   }
  ]
 }
};
