/* 大津市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大津市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIで形式分布を実測。GeoJSONは無く、地図形式13データセットを登録（DBF属性も実測）。
   label: ポップアップ見出しに使う属性（配列の場合は最初に値があるもの）
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   resources[].format: カタログ上の形式（GeoJSON / SHAPE / SHP等。地図形式判定に使う）
   url: カタログ上の実URL。 */
window.DATASET_CONFIG = {
 "大戸川浸水想定区域": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "SHINSUI",
  "category": "SHINSUI",
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "93e76592-06a0-4af8-8564-69ea5dbfe2a2",
    "name": "大戸川浸水想定区域（shape）",
    "format": "SHAPE",
    "size": 53703,
    "url": "https://data.bodik.jp/ja/dataset/0dc9238e-05c0-4073-91eb-28a0e1e54d7b/resource/93e76592-06a0-4af8-8564-69ea5dbfe2a2/download/zip"
   }
  ]
 },
 "防災マップデータ　防災マップ": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "38d468df-f387-45a4-91df-afdbf1e87ae5",
    "name": "防災マップ　shapeファイル",
    "format": "SHAPE",
    "size": 561979,
    "url": "https://data.bodik.jp/ja/dataset/827e4ee5-30c7-4900-8cbd-5037f61f4222/resource/38d468df-f387-45a4-91df-afdbf1e87ae5/download/shape.zip"
   }
  ]
 },
 "防災マップデータ　防災アセス　震度予測・液状化予測": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "ba512984-cd29-45c2-b725-5cc400c467b5",
    "name": "防災アセス震度予測・液状化予測　shapeファイル",
    "format": "SHAPE",
    "size": 431433,
    "url": "https://data.bodik.jp/ja/dataset/6e601fb0-dd50-4732-9461-3e0edc5dd4cd/resource/ba512984-cd29-45c2-b725-5cc400c467b5/download/bosaishindoekijokashp.zip"
   }
  ]
 },
 "防災マップデータ　防災アセス　活断層分布図": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "SAFIELD005",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "8d855967-ed7a-4b63-982a-446c39525c2b",
    "name": "防災アセス活断層分布図　shapeファイル",
    "format": "SHAPE",
    "size": 13702,
    "url": "https://data.bodik.jp/ja/dataset/055b847f-6579-4bec-9dc1-159d6a63070b/resource/8d855967-ed7a-4b63-982a-446c39525c2b/download/bosaikatsudansoshp.zip"
   }
  ]
 },
 "琵琶湖浸水想定区域": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "SHINSUI",
  "category": "SHINSUI",
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "fd3ea7fd-b86e-4ffe-bcb3-6dc8df99041d",
    "name": "琵琶湖浸水想定区域（shape）",
    "format": "SHAPE",
    "size": 549934,
    "url": "https://data.bodik.jp/ja/dataset/47e3ed4d-1c78-44a8-901c-6ed183b56b3d/resource/fd3ea7fd-b86e-4ffe-bcb3-6dc8df99041d/download/zip"
   }
  ]
 },
 "活断層破線": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "SAFIELD005",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "6b7a3189-9d64-4e0c-a867-f41e8ec1819a",
    "name": "活断層破線（shape）",
    "format": "SHAPE",
    "size": 9338,
    "url": "https://data.bodik.jp/ja/dataset/00c9d280-b219-4a00-81d2-7d8e65925616/resource/6b7a3189-9d64-4e0c-a867-f41e8ec1819a/download/zip"
   }
  ]
 },
 "活断層実線": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "SAFIELD005",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "af7cee15-364a-4fff-997e-19b828488ccb",
    "name": "活断層実線　shape",
    "format": "SHAPE",
    "size": 3897,
    "url": "https://data.bodik.jp/ja/dataset/0a7ab50b-5f35-4609-a97d-f58928b89003/resource/af7cee15-364a-4fff-997e-19b828488ccb/download/zip"
   }
  ]
 },
 "土砂災害特別警戒区域（土石流）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "SAFIELD003",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "94fa821f-78db-4db0-ad33-7a533f815958",
    "name": "土砂災害特別警戒区域（土石流）shape",
    "format": "SHAPE",
    "size": 31897,
    "url": "https://data.bodik.jp/ja/dataset/4655ab23-6c33-463a-8e78-fe12fd8af141/resource/94fa821f-78db-4db0-ad33-7a533f815958/download/zip"
   }
  ]
 },
 "土砂災害特別警戒区域（急傾斜）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "SAFIELD003",
  "category": null,
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "79ee9915-42b4-4f1a-8f3a-1a85ca22387d",
    "name": "土砂災害特別警戒区域（急傾斜）shape",
    "format": "SHAPE",
    "size": 102927,
    "url": "https://data.bodik.jp/ja/dataset/8bf3dee4-034a-4f0d-99ae-c5cfac3072b3/resource/79ee9915-42b4-4f1a-8f3a-1a85ca22387d/download/zip"
   }
  ]
 },
 "土砂災害警戒区域（土石流）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "SAFIELD003",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "7d687f2b-c1ed-4e98-99ea-99475533bec7",
    "name": "土砂災害警戒区域（土石流）shape",
    "format": "SHAPE",
    "size": 174740,
    "url": "https://data.bodik.jp/ja/dataset/12495bdb-1e84-4a7a-83f4-aefa2461686c/resource/7d687f2b-c1ed-4e98-99ea-99475533bec7/download/zip"
   }
  ]
 },
 "土砂災害警戒区域（急傾斜）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "SAFIELD003",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "1dc3184d-42a8-4cbb-a246-cb0006e2b1dc",
    "name": "土砂災害警戒区域（急傾斜）shape",
    "format": "SHAPE",
    "size": 141660,
    "url": "https://data.bodik.jp/ja/dataset/2098b675-4ca7-4038-be04-f6ec60ea0b62/resource/1dc3184d-42a8-4cbb-a246-cb0006e2b1dc/download/zip"
   }
  ]
 },
 "土砂災害の危険性が高い区域": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "d5df0ae5-d576-4fe2-9078-98f876a8e88b",
    "name": "土砂災害の危険性が高い区域（shape）",
    "format": "SHAPE",
    "size": 311302,
    "url": "https://data.bodik.jp/ja/dataset/de82274e-e40c-4a76-b5fa-db6fa30e5725/resource/d5df0ae5-d576-4fe2-9078-98f876a8e88b/download/zip"
   }
  ]
 },
 "指定緊急避難場所兼指定避難所（shapeファイル）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "NAME",
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "e08ecb04-1904-4803-89df-316a7d33a89d",
    "name": "指定緊急避難場所兼指定避難所（shape）",
    "format": "SHAPE",
    "size": 15481,
    "url": "https://data.bodik.jp/dataset/f8916aaf-4fa5-463f-a539-64d3ba8e9194/resource/e08ecb04-1904-4803-89df-316a7d33a89d/download/zip"
   }
  ]
 }
};
