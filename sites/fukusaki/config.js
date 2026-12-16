/* 福崎町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 福崎町オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "福崎町_2015年人口": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "S_NAME",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "e052cf4a-8065-43f9-bf24-f464c1dcb9b1",
    "name": "福崎町_小地域区域図",
    "size": 425976,
    "url": "https://data.bodik.jp/ja/dataset/7d20bb74-02d8-4689-a7f8-b41558412afd/resource/e052cf4a-8065-43f9-bf24-f464c1dcb9b1/download/fukusaki.geojson"
   }
  ]
 },
 "福崎町_洪水浸水想定": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "水系名",
  "category": "浸水深度",
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "9a25da46-8d45-4e43-83ff-64ae19125c9e",
    "name": "福崎町_洪水浸水想定区域図",
    "size": 135371,
    "url": "https://data.bodik.jp/ja/dataset/1a94f095-9eb0-4e1b-a837-763cc4d2b983/resource/9a25da46-8d45-4e43-83ff-64ae19125c9e/download/kouzui_shinsui_hukusaki.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "550e585b-14f0-4583-a1a8-93df780a61e8",
    "name": "塗分け用ポリゴンデータ",
    "size": 163765,
    "url": "https://data.bodik.jp/ja/dataset/cd9111d8-0b7e-4347-8931-507d60439861/resource/550e585b-14f0-4583-a1a8-93df780a61e8/download/284432_hyogo_fukusaki.geojson"
   }
  ]
 }
};
