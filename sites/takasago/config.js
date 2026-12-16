/* 高砂市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 高砂市オープンデータマップ データセット設定
   2026-12-16に姫路圏域CKAN APIと各GeoJSONの実測（サイズ・件数・属性・bbox）から生成。
   label: ポップアップ見出しに使う属性（配列の場合は最初に値があるもの）
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   resources[].format: カタログ上の形式（GeoJSON / SHAPE / SHP等。地図形式判定に使う）
   url: カタログ上の実URL。 */
window.DATASET_CONFIG = {
 "選挙関係【選挙管理委員会事務局】": {
  "kind": "facility",
  "group": "施設・行政",
  "label": [
   "名称",
   "設置場所"
  ],
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "df62f2f9-db09-4585-be9b-f6b335edf7d3",
    "name": "投票所一覧",
    "format": "GEOJSON",
    "size": 43568,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/90cad7a3-68ab-4e75-8d81-2769a3e9ad13/resource/df62f2f9-db09-4585-be9b-f6b335edf7d3/download/282162_touhyousyo.geojson"
   },
   {
    "id": "f7b83d3c-5cf6-41a5-9a50-bcfd363a8e61",
    "name": "ポスター掲示場設置場所一覧",
    "format": "GEOJSON",
    "size": 149016,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/90cad7a3-68ab-4e75-8d81-2769a3e9ad13/resource/f7b83d3c-5cf6-41a5-9a50-bcfd363a8e61/download/282162_poster_posting_place.geojson"
   }
  ]
 },
 "消防関連【消防本部】": {
  "kind": "facility",
  "group": "防災・安全",
  "label": [
   "分団名",
   "ポンプ庫名",
   "事業所名",
   "所在地_連結表記"
  ],
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "191a8724-32c4-4e94-b0e7-59a5f060da4e",
    "name": "消防水利施設一覧",
    "format": "GEOJSON",
    "size": 1576319,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/c3ea2f3c-c3be-47e5-a4e0-198cc79fe092/resource/191a8724-32c4-4e94-b0e7-59a5f060da4e/download/282162_fire_hydrant.geojson"
   },
   {
    "id": "26a79573-9bb0-41c6-86a6-0bc7d831f4e0",
    "name": "消防団分団車庫一覧",
    "format": "GEOJSON",
    "size": 6796,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/c3ea2f3c-c3be-47e5-a4e0-198cc79fe092/resource/26a79573-9bb0-41c6-86a6-0bc7d831f4e0/download/282162_syouboudanbundansyako.geojson"
   },
   {
    "id": "ea1bf936-f877-45d1-af45-9e6942d1d0fb",
    "name": "消防団ポンプ庫一覧",
    "format": "GEOJSON",
    "size": 15486,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/c3ea2f3c-c3be-47e5-a4e0-198cc79fe092/resource/ea1bf936-f877-45d1-af45-9e6942d1d0fb/download/.geojson"
   },
   {
    "id": "6f405ba9-049b-46a9-8873-36eb9f075b52",
    "name": "消防団協力事業所一覧",
    "format": "GEOJSON",
    "size": 9771,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/c3ea2f3c-c3be-47e5-a4e0-198cc79fe092/resource/6f405ba9-049b-46a9-8873-36eb9f075b52/download/.geojson"
   }
  ]
 },
 "公共施設【公共施設マネジメント室】": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "e9296c31-6702-48ee-8496-6e1bb371d03a",
    "name": "公共施設一覧",
    "format": "GEOJSON",
    "size": 250480,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/778de352-0baf-46ce-b83b-142039d63018/resource/e9296c31-6702-48ee-8496-6e1bb371d03a/download/282162_public_facility.geojson"
   }
  ]
 },
 "指定緊急避難場所一覧【危機管理室】": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "45e3c304-e3b8-495c-ae46-cfbbffefbf3f",
    "name": "指定緊急避難場所一覧",
    "format": "GEOJSON",
    "size": 71358,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/f7f8e879-134a-4f4b-890e-abae92a7b7a0/resource/45e3c304-e3b8-495c-ae46-cfbbffefbf3f/download/282162_evacuation_space.geojson"
   }
  ]
 },
 "観光施設一覧【広報観光課】": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "b6e03028-048a-40f7-97fa-49bc965cdfb4",
    "name": "高砂市観光マップ(観光施設一覧)",
    "format": "GEOJSON",
    "size": 105413,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/4b731d39-e080-4788-ad01-058be54622f0/resource/b6e03028-048a-40f7-97fa-49bc965cdfb4/download/.geojson"
   }
  ]
 },
 "公衆無線LAN（フリースポット）一覧【ICT推進課】": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "66b0a00d-6161-4093-8aec-4ee0720b9ff2",
    "name": "公衆無線LAN（フリースポット）一覧",
    "format": "GEOJSON",
    "size": 21266,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/7925000a-8259-4d9f-8716-0a11361a6f62/resource/66b0a00d-6161-4093-8aec-4ee0720b9ff2/download/lan.geojson"
   }
  ]
 },
 "文化財一覧【生涯学習課】": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "名称",
  "category": "種類",
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "f1682d74-3ab4-408e-8f52-738efbf078b5",
    "name": "国指定文化財",
    "format": "GEOJSON",
    "size": 1974,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/38dca097-cd47-4a6b-bef6-bd2060a3a105/resource/f1682d74-3ab4-408e-8f52-738efbf078b5/download/.geojson"
   },
   {
    "id": "88a6257b-45bd-4906-92df-d63ff14ea2f2",
    "name": "国登録文化財",
    "format": "GEOJSON",
    "size": 14181,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/38dca097-cd47-4a6b-bef6-bd2060a3a105/resource/88a6257b-45bd-4906-92df-d63ff14ea2f2/download/.geojson"
   },
   {
    "id": "8ae5bf55-c6ab-42e0-9429-0fa1afd8f268",
    "name": "県指定文化財",
    "format": "GEOJSON",
    "size": 13952,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/38dca097-cd47-4a6b-bef6-bd2060a3a105/resource/8ae5bf55-c6ab-42e0-9429-0fa1afd8f268/download/.geojson"
   },
   {
    "id": "1bf4d3a1-3a3a-42ef-9e47-dbbfe1304703",
    "name": "市指定文化財",
    "format": "GEOJSON",
    "size": 29894,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/38dca097-cd47-4a6b-bef6-bd2060a3a105/resource/1bf4d3a1-3a3a-42ef-9e47-dbbfe1304703/download/.geojson"
   },
   {
    "id": "f97c6d0c-540c-4419-90b5-ecae46c70804",
    "name": "ふるさと文化財",
    "format": "GEOJSON",
    "size": 18059,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/38dca097-cd47-4a6b-bef6-bd2060a3a105/resource/f97c6d0c-540c-4419-90b5-ecae46c70804/download/.geojson"
   }
  ]
 },
 "環境関連【エコクリーンピアはりま】": {
  "kind": "facility",
  "group": "その他",
  "label": [
   "設置場所",
   "店舗名"
  ],
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "e36d60f6-8674-449a-98a2-11acef6156e3",
    "name": "拠点回収ボックス設置場所及び回収品目一覧",
    "format": "GEOJSON",
    "size": 25259,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ca24d362-196d-4f47-9617-948b9992247e/resource/e36d60f6-8674-449a-98a2-11acef6156e3/download/.geojson"
   },
   {
    "id": "7f48fa64-c8ae-47cb-910d-347b2719ed49",
    "name": "食べきり運動協力店一覧",
    "format": "GEOJSON",
    "size": 40027,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ca24d362-196d-4f47-9617-948b9992247e/resource/7f48fa64-c8ae-47cb-910d-347b2719ed49/download/.geojson"
   }
  ]
 },
 "AED設置場所【消防本部】": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "1d1fbfa1-976a-4aea-bc63-d7c75d8cb422",
    "name": "AED設置個所一覧",
    "format": "GEOJSON",
    "size": 190218,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/49fb1df2-1796-4b10-abd6-4d01462f9152/resource/1d1fbfa1-976a-4aea-bc63-d7c75d8cb422/download/aed.geojson"
   }
  ]
 },
 "公園一覧【道路公園課】": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "PARKNAME",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "8efac52a-1c2a-4e5f-969e-5c5df09cae24",
    "name": "公園一覧",
    "format": "GEOJSON",
    "size": 127507,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/b27aad1e-dde9-480e-806f-cfc7b5bde2ee/resource/8efac52a-1c2a-4e5f-969e-5c5df09cae24/download/.geojson"
   }
  ]
 },
 "子育て支援施設【幼児保育課】": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": "種別",
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "c8512a81-5c91-4529-b4be-002ae31abf5c",
    "name": "子育て施設一覧",
    "format": "GEOJSON",
    "size": 45616,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ac5dbe5c-403b-4a7a-ba7f-3ee9361ccf0c/resource/c8512a81-5c91-4529-b4be-002ae31abf5c/download/.geojson"
   }
  ]
 },
 "オンライン相談用端末設置場所一覧【ICT推進課】": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "0697a3cc-a786-4284-80aa-035f0e946d14",
    "name": "オンライン相談用端末設置場所一覧",
    "format": "GEOJSON",
    "size": 7071,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/1f8e363f-e77a-40b0-aaf1-1d9c86600330/resource/0697a3cc-a786-4284-80aa-035f0e946d14/download/.geojson"
   }
  ]
 }
};
