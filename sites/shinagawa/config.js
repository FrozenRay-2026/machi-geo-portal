/* 品川区オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 品川区オープンデータマップ データセット設定
   2026-12-16に東京都オープンデータカタログAPIで実測（件数・形式・ライセンスCC BY 4.0）して生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   resources[].format: カタログ上の形式
   url: カタログ上の実URL。 */
window.DATASET_CONFIG = {
 "防火水槽": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "所在地",
  "category": "管轄",
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "c48b06df-6853-4382-92bf-b1c79aeaed85",
    "name": "防火水槽の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 72704,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/bokasuiso.geojson"
   }
  ]
 },
 "避難道路": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "種別",
  "category": "種別",
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "d06de742-3181-4bca-bcbb-37fe339f52b8",
    "name": "避難道路の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 4096,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/hinandoro.geojson"
   }
  ]
 },
 "二次避難所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "b83e7f87-d7e4-42d6-b856-56855a9d69f4",
    "name": "二次避難所の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 6144,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/2hinansho.geojson"
   }
  ]
 },
 "徒歩帰宅支援対象道路": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "種別",
  "category": "種別",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "0f7e901a-ee69-4c95-9227-cc97e4ab1418",
    "name": "徒歩帰宅支援対象道路の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 8192,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/tohokitakushiendoro.geojson"
   }
  ]
 },
 "地区内残留地区": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "8cd4b97a-e7dc-4f4b-aede-b64b6e2f06c8",
    "name": "地区内残留地区の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 45056,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/chikunaizanryuchiku.geojson"
   }
  ]
 },
 "消防署": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "719b7f9d-48af-42ea-85ff-baaeb258e7fa",
    "name": "消防署の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 1024,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/firestation.geojson"
   }
  ]
 },
 "消防出張所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "d4345855-bfbe-44d2-a390-f08ca19cfe76",
    "name": "消防出張所の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 1024,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/shoboshutchojo.geojson"
   }
  ]
 },
 "消火栓": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "所在地",
  "category": "管轄",
  "baseColor": "#008837",
  "resources": [
   {
    "id": "3ffdb327-b583-4dd4-b7f4-05450cd90e0d",
    "name": "消火栓の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 654336,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/shokasen.geojson"
   }
  ]
 },
 "行政防災無線固定系": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "種別",
  "category": "種別",
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "493f6854-8523-4f48-bdc9-9bfcc443ef89",
    "name": "行政防災無線固定系の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 27648,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/musenkoteikei.geojson"
   }
  ]
 },
 "公園・緑地・防災活動広場": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "8efd427c-5b25-4127-ae86-3aa7bfb41b7b",
    "name": "公園・緑地・防災活動広場の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 175104,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/hiroba.geojson"
   }
  ]
 },
 "交番": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "種別",
  "category": "種別",
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "766673ef-ac70-42b8-96b4-b7c81a794b5e",
    "name": "交番の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 6144,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/koban.geojson"
   }
  ]
 },
 "警察署": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "e5bf329d-5067-415f-83b6-8e8ee0a78353",
    "name": "警察署の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 1024,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/policestation.geojson"
   }
  ]
 },
 "接道部分布": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": [
   {
    "id": "3a7d2258-4f8f-4f0f-b035-b10ce5a490aa",
    "name": "接道部分布情報(geojson形式)",
    "format": "GeoJSON",
    "size": 54105088,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/setsudobubunpu.geojson"
   }
  ]
 },
 "H21緑被分布": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": [
   {
    "id": "3806639c-976a-48ec-81a0-16bc4e2ce749",
    "name": "H21緑被分布情報(geojson形式)",
    "format": "GeoJSON",
    "size": 106431488,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/h21ryokuhibunpu.geojson"
   }
  ]
 },
 "指定道路現況図": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "種別",
  "category": "種別",
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "0c64d9e9-5836-4042-b1e9-0527b1941cff",
    "name": "2号道路の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 52224,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/2godoro.geojson"
   },
   {
    "id": "b1846ad3-1950-4ed6-80c3-293b30a6e8a0",
    "name": "3号道路の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 62464,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/3godoro.geojson"
   },
   {
    "id": "816550f9-bacc-4a09-9866-dceccd88a8fa",
    "name": "4号道路の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 92160,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/4godoro.geojson"
   },
   {
    "id": "96197694-a266-4186-bc37-7d5e85e8e8b9",
    "name": "要調査箇所の位置情報(geojson形式)",
    "format": "GeoJSON",
    "size": 89088,
    "url": "https://www.opendata.metro.tokyo.lg.jp/shinagawa/youchosa.geojson"
   }
  ]
 }
};
