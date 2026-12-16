/* 鹿児島市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 鹿児島市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIで形式分布を実測。GeoJSONは無く、地図形式12データセットを登録（DBF属性も実測）。
   label: ポップアップ見出しに使う属性（配列の場合は最初に値があるもの）
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   resources[].format: カタログ上の形式（GeoJSON / SHAPE / SHP等。地図形式判定に使う）
   url: カタログ上の実URL。 */
window.DATASET_CONFIG = {
 "工事情報": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "工事名",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "85550de7-0734-445c-96e0-a492f1bf6dda",
    "name": "市が発注し工事している箇所データ_20261101.zip",
    "format": "SHP",
    "size": 29787,
    "url": "https://data.bodik.jp/ja/dataset/96d4fb78-a5dd-4277-8cda-c30dc1b2fb2a/resource/85550de7-0734-445c-96e0-a492f1bf6dda/download/kouji_20261101.zip"
   }
  ]
 },
 "悪臭規制": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "悪臭指定",
  "category": "悪臭指定",
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "d2a30f00-a5a7-4c50-b631-c1c98be42fab",
    "name": "悪性の規制地域の区分と特定工場に係る規制基準データ",
    "format": "SHP",
    "size": 755023,
    "url": "https://data.bodik.jp/dataset/dba7e59f-eaa5-44bc-ac37-880cd240c9e8/resource/d2a30f00-a5a7-4c50-b631-c1c98be42fab/download/3-26_akushukisei.zip"
   }
  ]
 },
 "振動規制": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "振動指定",
  "category": "振動指定",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "9665b6b2-d7ed-4ec8-8eeb-23f15d10b7c6",
    "name": "振動の規制地域の区分と特定工場等に係る規制基準データ",
    "format": "SHP",
    "size": 393885,
    "url": "https://data.bodik.jp/ja/dataset/5147ccf3-b4f1-4c40-b1bd-56864abd367f/resource/9665b6b2-d7ed-4ec8-8eeb-23f15d10b7c6/download/3-25_shindokisei.zip"
   }
  ]
 },
 "騒音規制": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "騒音指定",
  "category": "騒音指定",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "b9f3d832-edae-4c32-9295-a53ee0fb408a",
    "name": "騒音の規制地域の区分と特定工場等に係る規制基準データ",
    "format": "SHP",
    "size": 848570,
    "url": "https://data.bodik.jp/ja/dataset/5d1f90ad-a6b1-4e8f-822a-377d56052e56/resource/b9f3d832-edae-4c32-9295-a53ee0fb408a/download/3-24_soonkisei.zip"
   }
  ]
 },
 "建築基準法道路": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "SAFIELD000",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "0df0dc13-0021-4d24-b7a2-e9a65a5fb7d4",
    "name": "建築基準法上の道路データ",
    "format": "SHP",
    "size": 1514201,
    "url": "https://data.bodik.jp/dataset/2388dada-2e19-4a1c-9bb9-23aa0e5cf9d6/resource/0df0dc13-0021-4d24-b7a2-e9a65a5fb7d4/download/3-8_kenchikudoro.zip"
   }
  ]
 },
 "桜島関連（立入禁止区域）": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "0f2df46a-c8fd-4117-bb3e-71c8e8c880f5",
    "name": "桜島の立入禁止区域データ",
    "format": "SHP",
    "size": 1802,
    "url": "https://data.bodik.jp/ja/dataset/ca3d2901-aafe-4876-8d4d-e9f0f1e143e6/resource/0f2df46a-c8fd-4117-bb3e-71c8e8c880f5/download/4-3_sakurajimatatiirikinsikuiki.zip"
   }
  ]
 },
 "商店街": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "292d292a-efdc-4a4f-90dc-68bc0c457e83",
    "name": "商店街データ",
    "format": "SHP",
    "size": 21607,
    "url": "https://data.bodik.jp/ja/dataset/6908629d-3d67-479a-a0b8-49ed59bb0460/resource/292d292a-efdc-4a4f-90dc-68bc0c457e83/download/3-20_shotengai.zip"
   }
  ]
 },
 "自転車等放置禁止区域": {
  "kind": "facility",
  "group": "交通",
  "label": "施設名",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "778cbf1d-85a7-4620-a2eb-363aaa63df7d",
    "name": "条例に定められた自転車等放置禁止区域データ",
    "format": "SHP",
    "size": 27844,
    "url": "https://data.bodik.jp/ja/dataset/aef146a7-530d-4bf8-8842-5de3df5aea20/resource/778cbf1d-85a7-4620-a2eb-363aaa63df7d/download/3-18_jiteinnsyatouhoutikinnsikuiki.zip"
   }
  ]
 },
 "路上禁煙区": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "9cf2a6ad-164b-4c27-bf1b-206159a27d77",
    "name": "条例に定められた路上禁煙区データ",
    "format": "SHP",
    "size": 6425,
    "url": "https://data.bodik.jp/ja/dataset/b5c71f85-6efd-4d68-84f8-80011f7e4989/resource/9cf2a6ad-164b-4c27-bf1b-206159a27d77/download/3-14_rojyoukituennku.zip"
   }
  ]
 },
 "小学校区": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "9a1b926c-fbef-438f-990d-9908555e79d3",
    "name": "市立の小学校毎の学校区データ",
    "format": "SHP",
    "size": 1047249,
    "url": "https://data.bodik.jp/dataset/6e6eab34-2de7-44bd-8387-b16851868044/resource/9a1b926c-fbef-438f-990d-9908555e79d3/download/3-10_shogakku.zip"
   }
  ]
 },
 "市道網図": {
  "kind": "facility",
  "group": "交通",
  "label": "NAME",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "38c6d3c1-86b3-4335-bb44-2287e6bf0d30",
    "name": "市道網図",
    "format": "SHP",
    "size": 2183197,
    "url": "https://data.bodik.jp/ja/dataset/b144b2c9-1a2c-4bcd-8650-1c62ac9d7a66/resource/38c6d3c1-86b3-4335-bb44-2287e6bf0d30/download/3-7_sidoumouzu.zip"
   }
  ]
 },
 "中学校区": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "a5d625e5-8270-47c8-a1a3-6567ab0960de",
    "name": "市立の中学校毎の学校区データ",
    "format": "SHP",
    "size": 859210,
    "url": "https://data.bodik.jp/dataset/42bb0d4c-8185-4423-807b-ceef662c7525/resource/a5d625e5-8270-47c8-a1a3-6567ab0960de/download/3-12_chugakku.zip"
   }
  ]
 }
};
