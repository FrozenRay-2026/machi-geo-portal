/* 真鶴町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 真鶴町オープンデータマップ データセット設定
   2026-12-15にBODIKカタログAPIと各GeoJSONの実測から生成。
   対象はGeoJSON保有20件全件（各データセットGeoJSONは1つだけ）。
   真鶴町のGeoJSONは大半で属性の日本語が文字化けした状態で公開されている。
   データは公開先そのまま表示し、CSV等による属性の差し替えはしない
   （2026-12-15 伊藤さんの指示でCSV差し替えを廃止）。
   そのため属性名が文字化けしているデータセットは label/category を
   null とし、単色表示・ポップアップは属性をそのまま出す。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "避難場所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "f71b0755-14a1-4cdb-92fd-83ffdac35c92",
    "name": "避難場所",
    "size": 4110,
    "url": "https://data.bodik.jp/ja/dataset/cfe571b8-0ad8-48a1-a244-c0a5a4e8bbe5/resource/f71b0755-14a1-4cdb-92fd-83ffdac35c92/download/d_20250220_200505_fdaffd73.geojson"
   }
  ]
 },
 "指定避難所（町指定）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "b5538381-9a15-42c6-9874-994302779618",
    "name": "指定避難所（町指定）",
    "size": 1193,
    "url": "https://data.bodik.jp/dataset/147882fd-2566-46c4-a5cb-0a9e569fda97/resource/b5538381-9a15-42c6-9874-994302779618/download/d_20250220_200503_589126d1.geojson"
   }
  ]
 },
 "指定緊急避難場所（町指定）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "b9fd19f6-86eb-4c67-a7d1-b0a802b0a018",
    "name": "指定緊急避難場所（町指定）",
    "size": 1193,
    "url": "https://data.bodik.jp/dataset/d09e7c7d-8c73-49e4-8630-c5e8bbcd87d7/resource/b9fd19f6-86eb-4c67-a7d1-b0a802b0a018/download/d_20250220_200503_589126d1.geojson"
   }
  ]
 },
 "消防署": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "88853b41-90bb-44d3-94c0-86d96ea9b95e",
    "name": "消防署",
    "size": 1623,
    "url": "https://data.bodik.jp/dataset/d16f580d-b6d8-4168-b0b8-fbce8c2e6855/resource/88853b41-90bb-44d3-94c0-86d96ea9b95e/download/d_20250220_200503_15067340.geojson"
   }
  ]
 },
 "消火栓": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "KEY",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "982d661c-aac8-42d4-a015-a17d1988bab5",
    "name": "消火栓",
    "size": 15477,
    "url": "https://data.bodik.jp/ja/dataset/8b3c583d-68c2-4ada-a6aa-7727c57eb6b2/resource/982d661c-aac8-42d4-a015-a17d1988bab5/download/d_20250220_200505_f1fb965a.geojson"
   }
  ]
 },
 "防火水槽": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "KEY",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "cdff9fc2-5daf-4f5f-b09b-7316ab91e544",
    "name": "防火水槽",
    "size": 14617,
    "url": "https://data.bodik.jp/ja/dataset/67ead95c-92bc-4b2d-a12a-7b435b362143/resource/cdff9fc2-5daf-4f5f-b09b-7316ab91e544/download/d_20250220_200505_d47fd838.geojson"
   }
  ]
 },
 "警察署": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "fe2ed374-c3b0-4b48-adc7-cc51dba33783",
    "name": "警察署",
    "size": 295,
    "url": "https://data.bodik.jp/dataset/37ba9dec-d6b0-43f8-8d94-550e7f13b9a4/resource/fe2ed374-c3b0-4b48-adc7-cc51dba33783/download/d_20250220_200503_b059c297.geojson"
   }
  ]
 },
 "カーブミラー": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "8cb5a0b9-449e-46a8-99d2-846e6ac5b16f",
    "name": "カーブミラー",
    "size": 36176,
    "url": "https://data.bodik.jp/ja/dataset/4e6bf0c2-b1d3-4674-9e26-2ebef1edc889/resource/8cb5a0b9-449e-46a8-99d2-846e6ac5b16f/download/d_20250220_200505_6689dbc5.geojson"
   }
  ]
 },
 "要配慮者利用施設": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "f26b5e8a-9fbf-4f1b-b508-76cc812fd26f",
    "name": "要配慮者利用施設",
    "size": 1993,
    "url": "https://data.bodik.jp/dataset/271f99ef-933c-41fd-805e-a9275aad1ef0/resource/f26b5e8a-9fbf-4f1b-b508-76cc812fd26f/download/d_20250220_200503_6329d282.geojson"
   }
  ]
 },
 "町内子育て支援施設": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": null,
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "6e939ba5-9d63-4016-9819-d9b31c19c1e1",
    "name": "町内子育て支援施設",
    "size": 1482,
    "url": "https://data.bodik.jp/ja/dataset/dda8ac2f-75af-4e44-8d7a-65db53831039/resource/6e939ba5-9d63-4016-9819-d9b31c19c1e1/download/d_20250218_200506_1e7890ba.geojson"
   }
  ]
 },
 "病院": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "a79530da-d1ed-4a93-840d-6a0ecb16cd52",
    "name": "病院",
    "size": 409,
    "url": "https://data.bodik.jp/ja/dataset/0c251c74-e939-42fd-92ca-b3d9b80a3776/resource/a79530da-d1ed-4a93-840d-6a0ecb16cd52/download/d_20250220_200503_0e9953ee.geojson"
   }
  ]
 },
 "町内医療機関": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "ef2a9d10-b11e-4631-9703-00f97cc31ae2",
    "name": "町内医療機関",
    "size": 1786,
    "url": "https://data.bodik.jp/ja/dataset/c094373e-f3fa-4782-ac2e-eddadc39eaa6/resource/ef2a9d10-b11e-4631-9703-00f97cc31ae2/download/d_20250218_200507_37688539.geojson"
   }
  ]
 },
 "町内介護施設": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": null,
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "25822ed4-85c0-42d9-a109-2e1a533dc705",
    "name": "町内介護施設",
    "size": 3382,
    "url": "https://data.bodik.jp/ja/dataset/f99017ef-6737-423d-bcaf-b7f7be0acb13/resource/25822ed4-85c0-42d9-a109-2e1a533dc705/download/d_20250220_200505_803a8df4.geojson"
   }
  ]
 },
 "バス停": {
  "kind": "facility",
  "group": "交通",
  "label": null,
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "c9795f4c-4baa-4b70-959b-40adfc7e6af9",
    "name": "バス停",
    "size": 15111,
    "url": "https://data.bodik.jp/ja/dataset/5e23db34-86a8-4cfb-83c3-778ddad56507/resource/c9795f4c-4baa-4b70-959b-40adfc7e6af9/download/d_20250220_200504_f649cc79.geojson"
   }
  ]
 },
 "観光スポット": {
  "kind": "facility",
  "group": "観光・文化",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "31fd5a06-7d56-4905-9883-d15689ccaa2c",
    "name": "観光スポット",
    "size": 6393,
    "url": "https://data.bodik.jp/ja/dataset/6ad61c12-b208-4f95-8e64-cc798e05cef9/resource/31fd5a06-7d56-4905-9883-d15689ccaa2c/download/d_20250220_200504_c78053a8.geojson"
   }
  ]
 },
 "埋蔵文化財": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "埋蔵文化財",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "71f0970c-05a5-493c-81c1-7122218fdbb3",
    "name": "D_20250220_200505_EF7EFD5C -",
    "size": 28056,
    "url": "https://data.bodik.jp/ja/dataset/c7cef02a-6590-4ea9-8a06-37a093797cfa/resource/71f0970c-05a5-493c-81c1-7122218fdbb3/download/d_20250220_200505_ef7efd5c-.geojson"
   }
  ]
 },
 "埋蔵文化財_点": {
  "kind": "facility",
  "group": "観光・文化",
  "label": null,
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "0a3885f6-2c23-451e-9318-56d7088c275c",
    "name": "埋蔵文化財_点",
    "size": 1136,
    "url": "https://data.bodik.jp/dataset/4f467a6d-39c0-4ccf-8b67-bd0b16217ebb/resource/0a3885f6-2c23-451e-9318-56d7088c275c/download/d_20250220_200505_f5fd38ec.geojson"
   }
  ]
 },
 "投票区": {
  "kind": "facility",
  "group": "施設・行政",
  "label": null,
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "f24f6dec-f2dc-44bb-b249-0987e6282c9f",
    "name": "投票区",
    "size": 362458,
    "url": "https://data.bodik.jp/ja/dataset/96f67921-ab54-42b9-b9b6-ceeecbfe9d08/resource/f24f6dec-f2dc-44bb-b249-0987e6282c9f/download/d_20250220_200504_de7f1116.geojson"
   }
  ]
 },
 "自治会区域": {
  "kind": "facility",
  "group": "施設・行政",
  "label": null,
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "8b5a9b4a-a6c9-49ff-8709-e0c39492c94f",
    "name": "自治会区域",
    "size": 347530,
    "url": "https://data.bodik.jp/dataset/179e19ca-6641-4f30-aec0-cbd40efdc062/resource/8b5a9b4a-a6c9-49ff-8709-e0c39492c94f/download/d_20250220_200503_74cfce23.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": "MOJI",
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "64ada66c-2e12-48b3-8c2d-d371bb3558c1",
    "name": "塗分け用ポリゴンデータ",
    "size": 21372,
    "url": "https://data.bodik.jp/dataset/f24a5e0e-dff2-4539-8f12-184b1e9a1d81/resource/64ada66c-2e12-48b3-8c2d-d371bb3558c1/download/143839_kanagawa_manazuru.geojson"
   }
  ]
 }
};
