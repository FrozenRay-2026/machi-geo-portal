/* 那須塩原市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 那須塩原市オープンデータマップ データセット設定
   2026-12-17にカタログAPI（CKAN package_search）で実測（件数・形式・ライセンス）して生成。
   地図レイヤは実測確認済みのGeoJSON 49データセットを登録。 */
window.DATASET_CONFIG = {
 "【那須塩原市】市役所・支所・出張所": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "67a516fc-0aa6-40bd-90ce-213a079c11c4",
    "name": "市役所・支所・出張所",
    "format": "GeoJSON",
    "size": 4054,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/67a516fc-0aa6-40bd-90ce-213a079c11c4/010101.json"
   }
  ]
 },
 "【那須塩原市】消防、防災施設": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "c82a70dd-68af-4080-9f2a-d56deb684299",
    "name": "消防、防災施設",
    "format": "GeoJSON",
    "size": 5202,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/c82a70dd-68af-4080-9f2a-d56deb684299/011101.json"
   }
  ]
 },
 "【那須塩原市】指定避難所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "27338628-8dad-4132-b01d-c08cf53f7348",
    "name": "指定避難所 黒磯地区 西那須野地区 塩原地区",
    "format": "GeoJSON",
    "size": 67478,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/27338628-8dad-4132-b01d-c08cf53f7348/020101.json"
   }
  ]
 },
 "【那須塩原市】公衆無線LAN": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "設置場所",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "e2279161-5437-40e2-8c9a-c5414729c068",
    "name": "公衆無線LAN",
    "format": "GeoJSON",
    "size": 6783,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/e2279161-5437-40e2-8c9a-c5414729c068/070101.json"
   }
  ]
 },
 "【那須塩原市】子育て施設 認可外保育施設": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "8f5813cb-d6ea-4b62-8e4d-0c19e3054ed8",
    "name": "子育て施設 認可外保育施設",
    "format": "GeoJSON",
    "size": 5271,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/8f5813cb-d6ea-4b62-8e4d-0c19e3054ed8/010307.json"
   }
  ]
 },
 "【那須塩原市】子育て施設 地域型保育（小規模保育・家庭的保育）": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "6961a5af-e66e-4701-aedc-3ce31524a58a",
    "name": "子育て施設 地域型保育（小規模保育・家庭的保育）",
    "format": "GeoJSON",
    "size": 6376,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/6961a5af-e66e-4701-aedc-3ce31524a58a/010306.json"
   }
  ]
 },
 "【那須塩原市】子育て施設 子育てサポートステーション": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "b79f068b-5a0f-4e65-96dc-72e4ed85971d",
    "name": "子育て施設 子育てサポートステーション",
    "format": "GeoJSON",
    "size": 1052,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/b79f068b-5a0f-4e65-96dc-72e4ed85971d/010304.json"
   }
  ]
 },
 "【那須塩原市】子育て施設 放課後児童クラブ": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "2ee0ece6-e94d-4a2a-a2b4-31d96a9561f6",
    "name": "子育て施設 放課後児童クラブ",
    "format": "GeoJSON",
    "size": 17238,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/2ee0ece6-e94d-4a2a-a2b4-31d96a9561f6/010305-2.json"
   }
  ]
 },
 "【那須塩原市】ゆーバス停留所": {
  "kind": "facility",
  "group": "交通",
  "label": "停留所名",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "a7881e19-7f10-449f-903b-1caa2be32c47",
    "name": "塩原・上三依線",
    "format": "GeoJSON",
    "size": 13339,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/a7881e19-7f10-449f-903b-1caa2be32c47/09213402101.json"
   },
   {
    "id": "30856997-fd7e-48b5-b113-77d59c445c00",
    "name": "西那須野外循環線",
    "format": "GeoJSON",
    "size": 13484,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/30856997-fd7e-48b5-b113-77d59c445c00/09213402102.json"
   },
   {
    "id": "0c7ea8ab-00d6-45e7-8165-ede949c2e325",
    "name": "西那須野内循環線",
    "format": "GeoJSON",
    "size": 13923,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/0c7ea8ab-00d6-45e7-8165-ede949c2e325/09213402103.json"
   },
   {
    "id": "5f90f59d-2481-4473-8d3b-b55c3f6a99cd",
    "name": "西那須野線",
    "format": "GeoJSON",
    "size": 9389,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/5f90f59d-2481-4473-8d3b-b55c3f6a99cd/09213402104.json"
   },
   {
    "id": "38da3ba8-47f5-4d02-95d8-6c71e4f22a5b",
    "name": "黒磯線",
    "format": "GeoJSON",
    "size": 17960,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/38da3ba8-47f5-4d02-95d8-6c71e4f22a5b/09213402105.json"
   },
   {
    "id": "eeb82338-47d3-48f1-9866-772dfda21317",
    "name": "黒磯線（黒磯南高校止まり）",
    "format": "GeoJSON",
    "size": 6756,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/eeb82338-47d3-48f1-9866-772dfda21317/09213402106.json"
   }
  ]
 },
 "【那須塩原市】市営駐車場": {
  "kind": "facility",
  "group": "交通",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "7c5cfbe1-4711-4b4d-ad8f-b4e0c1d628d0",
    "name": "市営駐車場",
    "format": "GeoJSON",
    "size": 5947,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/7c5cfbe1-4711-4b4d-ad8f-b4e0c1d628d0/011601.json"
   }
  ]
 },
 "【那須塩原市】生活関連施設": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "cc6fadc4-6b1e-4eb7-86d3-921bebcd2507",
    "name": "生活関連施設",
    "format": "GeoJSON",
    "size": 1045,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/cc6fadc4-6b1e-4eb7-86d3-921bebcd2507/011401.json"
   }
  ]
 },
 "【那須塩原市】市営駐輪場": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "4f0b64e5-486b-44b1-b47d-e1bf5a05c258",
    "name": "市営駐輪場",
    "format": "GeoJSON",
    "size": 5783,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/4f0b64e5-486b-44b1-b47d-e1bf5a05c258/011602.json"
   }
  ]
 },
 "【那須塩原市】温泉 商工観光": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "586d3ae7-a7b5-472e-86a3-19790e4f88a5",
    "name": "温泉 商工観光課施設",
    "format": "GeoJSON",
    "size": 8482,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/d1b45012-9434-459c-bfb0-b898f3e3d217/050101.json"
   }
  ]
 },
 "【那須塩原市】観光施設 商工観光": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "554bab0a-7e11-4c9f-9b03-93b25eecc916",
    "name": "観光施設 商工観光施設",
    "format": "GeoJSON",
    "size": 2015,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/554bab0a-7e11-4c9f-9b03-93b25eecc916/010901.json"
   }
  ]
 },
 "【那須塩原市】観光スポットセレクション 商工観光": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "b8f091e7-c17b-4b63-b86f-11f76fa04529",
    "name": "観光スポットセレクション 商工観光施設",
    "format": "GeoJSON",
    "size": 11214,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/b8f091e7-c17b-4b63-b86f-11f76fa04529/050202.json"
   }
  ]
 },
 "【那須塩原市】花・紅葉ごよみ": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "522a32df-139c-448d-b28f-be003aef1138",
    "name": "花・紅葉ごよみ",
    "format": "GeoJSON",
    "size": 22971,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/522a32df-139c-448d-b28f-be003aef1138/050303-2.json"
   }
  ]
 },
 "【那須塩原市】その他の施設 商工観光": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "a5381de7-89bb-4ce3-adad-9b730700207c",
    "name": "その他の施設 商工観光施設",
    "format": "GeoJSON",
    "size": 988,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/07d0ad91-e45d-4496-b36c-90fead6dafed/011001.json"
   }
  ]
 },
 "【那須塩原市】産業施設 商工観光": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "2ddcbc48-8f48-4475-a6ed-7b67deff935b",
    "name": "産業施設 商工観光施設",
    "format": "GeoJSON",
    "size": 6251,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/2ddcbc48-8f48-4475-a6ed-7b67deff935b/010801-2.json"
   }
  ]
 },
 "【那須塩原市】温泉 産業観光建設（塩原支所）": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "cedf1125-f114-4730-80e5-4a3c137d5bc4",
    "name": "温泉 産業観光建設施設（塩原支所）",
    "format": "GeoJSON",
    "size": 6108,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/cedf1125-f114-4730-80e5-4a3c137d5bc4/050101.json"
   }
  ]
 },
 "【那須塩原市】観光スポットセレクション 産業観光建設（塩原支所）": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "7d36c3a3-bf7f-4cc2-95d9-66b9559bb058",
    "name": "観光スポットセレクション 産業観光建設施設（塩原支所）",
    "format": "GeoJSON",
    "size": 13942,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/7d36c3a3-bf7f-4cc2-95d9-66b9559bb058/050202.json"
   }
  ]
 },
 "【那須塩原市】観光施設 産業観光建設（塩原支所）": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "8fe911da-9748-486e-85cd-fa597ef34653",
    "name": "観光施設 産業観光建設施設（塩原支所）",
    "format": "GeoJSON",
    "size": 6834,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/8fe911da-9748-486e-85cd-fa597ef34653/010901.json"
   }
  ]
 },
 "【那須塩原市】ごみ処理施設": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "7c182b19-405f-4cc9-9203-7807ce39a2c5",
    "name": "ごみ処理施設",
    "format": "GeoJSON",
    "size": 2303,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/7c182b19-405f-4cc9-9203-7807ce39a2c5/011501.json"
   }
  ]
 },
 "【那須塩原市】墓地・霊園": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "4453ea36-2b15-4214-ac10-9941a43eb575",
    "name": "墓地・霊園",
    "format": "GeoJSON",
    "size": 2165,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/4453ea36-2b15-4214-ac10-9941a43eb575/011301.json"
   }
  ]
 },
 "【那須塩原市】公園 都市整備": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "d94a1299-e0fb-4c9a-9a9f-aac7dcb97763",
    "name": "公園 都市整備施設",
    "format": "GeoJSON",
    "size": 7243,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/d94a1299-e0fb-4c9a-9a9f-aac7dcb97763/011201.json"
   }
  ]
 },
 "【那須塩原市】観光スポットセレクション 都市整備": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "d3bcaadf-a507-4f53-955b-f4b6176b7dde",
    "name": "観光スポットセレクション 都市整備施設",
    "format": "GeoJSON",
    "size": 1063,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/d3bcaadf-a507-4f53-955b-f4b6176b7dde/050202.json"
   }
  ]
 },
 "【那須塩原市】その他の施設 下水道": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "c23f7546-dd39-460b-a463-0e0b301d7f96",
    "name": "その他の施設 下水道施設",
    "format": "GeoJSON",
    "size": 2196,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/add34a0a-da2d-4975-8a1a-27f711d5de04/011001.json"
   }
  ]
 },
 "【那須塩原市】AED": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "29a8f74f-f46e-4e7c-9c8e-388c89923a65",
    "name": "AED",
    "format": "GeoJSON",
    "size": 70560,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/29a8f74f-f46e-4e7c-9c8e-388c89923a65/030101.json"
   }
  ]
 },
 "【那須塩原市】観光スポットセレクション 生涯学習": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "cc93291f-bf69-4913-81e9-943ef09d993c",
    "name": "観光スポットセレクション 生涯学習施設",
    "format": "GeoJSON",
    "size": 7740,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/cc93291f-bf69-4913-81e9-943ef09d993c/050202.json"
   }
  ]
 },
 "【那須塩原市】その他の施設 農務畜産": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "76b168ad-f5e4-44f1-98e1-80931a0b5731",
    "name": "その他の施設 農務畜産施設",
    "format": "GeoJSON",
    "size": 1006,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/76b168ad-f5e4-44f1-98e1-80931a0b5731/011001.json"
   }
  ]
 },
 "【那須塩原市】産業施設 農務畜産": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "a7338164-2fff-4705-9528-cb1eab7ac89c",
    "name": "産業施設 農務畜産施設",
    "format": "GeoJSON",
    "size": 758,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/a7338164-2fff-4705-9528-cb1eab7ac89c/010801.json"
   }
  ]
 },
 "【那須塩原市】観光スポットセレクション 農務畜産": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "4e791e5e-4e45-4625-bd31-37caf90e78ea",
    "name": "観光スポットセレクション 農務畜産",
    "format": "GeoJSON",
    "size": 1422,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/4e791e5e-4e45-4625-bd31-37caf90e78ea/050202.json"
   }
  ]
 },
 "【那須塩原市】観光施設 農務畜産": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "8a7c22f8-cdff-4c16-b49d-fd5abb2d1d93",
    "name": "観光施設 農務畜産施設",
    "format": "GeoJSON",
    "size": 2113,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/8a7c22f8-cdff-4c16-b49d-fd5abb2d1d93/010901.json"
   }
  ]
 },
 "【那須塩原市】投票所": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "d4ed6b1f-3c3d-4ac2-ac31-f05b6cdc47e8",
    "name": "投票所",
    "format": "GeoJSON",
    "size": 31123,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/d4ed6b1f-3c3d-4ac2-ac31-f05b6cdc47e8/060101.json"
   }
  ]
 },
 "【那須塩原市】その他の施設 生涯学習": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "a94d9758-d94f-444a-9de5-ad9e03abb58c",
    "name": "その他の施設 生涯学習施設",
    "format": "GeoJSON",
    "size": 1046,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/a94d9758-d94f-444a-9de5-ad9e03abb58c/011001.json"
   }
  ]
 },
 "【那須塩原市】教育施設・教育関連施設 青少年センター": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "66e90852-4048-49dd-a21c-d75f6f7a6d03",
    "name": "教育施設・教育関連施設 青少年センター",
    "format": "GeoJSON",
    "size": 1010,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/66e90852-4048-49dd-a21c-d75f6f7a6d03/010403-1.json"
   }
  ]
 },
 "【那須塩原市】公民館・文化・生涯学習施設": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "e2b04e84-995a-4550-9df4-4364634afa4a",
    "name": "公民館・文化・生涯学習施設（分室以外）",
    "format": "GeoJSON",
    "size": 26544,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/e2b04e84-995a-4550-9df4-4364634afa4a/010601.json"
   },
   {
    "id": "cc3c7350-9914-4708-845e-478aa5e1a30c",
    "name": "公民館・文化・生涯学習施設(分室)",
    "format": "GeoJSON",
    "size": 14833,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/cc3c7350-9914-4708-845e-478aa5e1a30c/010601-02.json"
   }
  ]
 },
 "【那須塩原市】公園 スポーツ振興": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "9e0e24cb-9f29-4d60-8669-8e3331c1880d",
    "name": "公園 スポーツ振興施設",
    "format": "GeoJSON",
    "size": 3648,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/9e0e24cb-9f29-4d60-8669-8e3331c1880d/011201.json"
   }
  ]
 },
 "【那須塩原市】スポーツ施設": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "17b718f7-aa80-4a03-9cec-f7c5385cf679",
    "name": "スポーツ施設",
    "format": "GeoJSON",
    "size": 9361,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/17b718f7-aa80-4a03-9cec-f7c5385cf679/010701.json"
   }
  ]
 },
 "【那須塩原市】教育施設・教育関連施設 適応指導教室": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "353f734e-9c93-42b5-a784-5dfdde60132c",
    "name": "教育施設・教育関連施設 適応指導教室",
    "format": "GeoJSON",
    "size": 4156,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/353f734e-9c93-42b5-a784-5dfdde60132c/010405.json"
   }
  ]
 },
 "【那須塩原市】教育施設・教育関連施設 小学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "ab82097a-5c83-4c5c-ad3e-9bbe1255db59",
    "name": "教育施設・教育関連施設 小学校",
    "format": "GeoJSON",
    "size": 16104,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/ab82097a-5c83-4c5c-ad3e-9bbe1255db59/010401.json"
   }
  ]
 },
 "【那須塩原市】教育施設・教育関連施設 給食調理場": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "4bcf0ea5-1cdd-4ec1-bac1-c050f5aeee67",
    "name": "教育施設・教育関連施設 給食調理場",
    "format": "GeoJSON",
    "size": 2801,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/4bcf0ea5-1cdd-4ec1-bac1-c050f5aeee67/010404.json"
   }
  ]
 },
 "【那須塩原市】教育施設・教育関連施設 中学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "2d33d2d9-7e7e-4eac-a4ad-b276654e6f8f",
    "name": "教育施設・教育関連施設 中学校",
    "format": "GeoJSON",
    "size": 7382,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/2d33d2d9-7e7e-4eac-a4ad-b276654e6f8f/010402.json"
   }
  ]
 },
 "【那須塩原市】保健施設": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "47e69296-f37f-448a-8a03-2beb1d98413a",
    "name": "保健施設",
    "format": "GeoJSON",
    "size": 1912,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/47e69296-f37f-448a-8a03-2beb1d98413a/010201.json"
   }
  ]
 },
 "【那須塩原市】福祉施設 健康増進": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "eba065a0-bc50-41f0-804b-64007f971348",
    "name": "福祉施設 健康増進施設",
    "format": "GeoJSON",
    "size": 1009,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/eba065a0-bc50-41f0-804b-64007f971348/010501.json"
   }
  ]
 },
 "【那須塩原市】子育て施設 幼稚園": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "c8128e7f-b9fe-4020-89e1-673024d386f0",
    "name": "子育て施設 幼稚園",
    "format": "GeoJSON",
    "size": 2380,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/c8128e7f-b9fe-4020-89e1-673024d386f0/010303.json"
   }
  ]
 },
 "【那須塩原市】子育て施設 認定こども園": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "ed785182-c321-4609-9ea2-a5ed1c99d57c",
    "name": "子育て施設 認定こども園",
    "format": "GeoJSON",
    "size": 6013,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/a3d3aa63-5a24-4946-9e6e-e6e25c6b2459/010302.json"
   }
  ]
 },
 "【那須塩原市】子育て施設 保育園": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "3c056a68-6218-48c3-934c-08ac3628c933",
    "name": "子育て施設 保育園",
    "format": "GeoJSON",
    "size": 23728,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/3c056a68-6218-48c3-934c-08ac3628c933/010301.json"
   }
  ]
 },
 "【那須塩原市】赤ちゃんの駅 登録施設一覧": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "施設名",
  "category": null,
  "baseColor": "#000000",
  "resources": [
   {
    "id": "f5419919-1d97-4758-8035-1a48d70562c7",
    "name": "赤ちゃんの駅 登録施設一覧",
    "format": "GeoJSON",
    "size": 56332,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/f5419919-1d97-4758-8035-1a48d70562c7/070401.json"
   }
  ]
 },
 "【那須塩原市】福祉施設 高齢福祉": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "6377ca56-71fd-4935-aed1-33666421902b",
    "name": "福祉施設 高齢福祉施設",
    "format": "GeoJSON",
    "size": 7645,
    "url": "https://nasu-ckan.s3.amazonaws.com/ckan/resources/6377ca56-71fd-4935-aed1-33666421902b/010501.json"
   }
  ]
 }
};
