/* 相生市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later (see LICENSE) */
/* 相生市オープンデータマップ データセット設定
   旧相生版（site/config.js、2026-12-11に重複エントリ削除済みの14データセット）を
   正とし、姫路版UI移植に合わせて group（一覧のカテゴリ分類）と
   baseColor（カテゴリ色分けがないレイヤーの単色）だけを追加した。
   データセット名・リソースURL・fgbUrl は旧相生版から変えていない。
   label: ポップアップ見出しに使う属性
   category / resourceCategory: カテゴリ色分けに使う属性。nullは単色（baseColor）
   kind: "facility"（施設ポイント、GeoJSONを都度取得）/
         "map"（地図データ、FlatGeobufをHTTP Range取得で表示範囲分だけ参照）/
         "none"（相生市航空写真。姫路版同様、一覧に表示しない） */
window.AIOI_CONFIG = {
 "相生市航空写真": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "相生市地形図": {
  "kind": "map",
  "group": "地図データ",
  "label": null,
  "category": null,
  "baseColor": "#8C6D31",
  "resources": [
   {
    "id": "946ef0ce-4ea2-4ced-99f6-cbca002ed12f",
    "name": "annotation.geojson",
    "size": 1229751,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/5721e904-dab8-4a7a-b851-3e1125176766/download/annotation.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/dda40af1-e204-4cd0-9a5d-5798f2be1fa9/download/annotation.fgb"
   },
   {
    "id": "3aaeb0de-b3b8-4976-a3c1-06a5325027e5",
    "name": "boundary.geojson",
    "size": 208490,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/5397cb33-d9cd-440b-800a-94f479b74d91/download/boundary.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/0c225fb7-4a5b-433a-b9e4-58289dff5f74/download/boundary.fgb"
   },
   {
    "id": "51864716-ab2d-4098-ba49-755f010402dd",
    "name": "ctrlpt.geojson",
    "size": 18246799,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/f605e007-8618-49e9-a2d7-d50afae77cb9/download/ctrlpt.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/c298825a-0de5-490c-b565-848dc231c40f/download/ctrlpt.fgb"
   },
   {
    "id": "44c3edab-1e52-4e6f-a17d-2f32c8dff8f6",
    "name": "bldgsym.geojson",
    "size": 85888,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/9c7e8cfa-30a5-4bba-97b5-168bb824b7a2/download/bldgsym.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/18fdc538-9e2d-4c42-b1cb-45519340fe68/download/bldgsym.fgb"
   },
   {
    "id": "c2be1d84-21cc-41c9-b22d-6ac1ee8ef92b",
    "name": "bldgstr_1.geojson",
    "size": 3235,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/ca1366f1-5898-4f93-8cf8-19eb5b16f7f0/download/bldgstr_1.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/94b15569-b43c-4744-bff5-b1569413297f/download/bldgstr_1.fgb"
   },
   {
    "id": "2a1bed67-549f-4aea-afab-4fb61f0956de",
    "name": "bldgstr_3.geojson",
    "size": 41009,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/c08be34c-e2d8-4b3e-a216-d19c1af4dbfc/download/bldgstr_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/e61af337-439d-477c-9ee2-01afc5bd5c78/download/bldgstr_3.fgb"
   },
   {
    "id": "9ade417b-0d1b-4005-84f2-8be1406ae720",
    "name": "bldg_3.geojson",
    "size": 17710304,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/c90548ea-0463-46f8-93b0-01c4183776d7/download/bldg_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/31505347-a708-4fda-8421-f6cda5a24751/download/bldg_3.fgb"
   },
   {
    "id": "695dfe8b-7a4a-47da-a29e-3bb5e87e1d13",
    "name": "railfac_3.geojson",
    "size": 59758,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/110959f4-c538-4c89-912f-a5418ed881ae/download/railfac_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/c9eaf347-2c13-43c9-afac-ed3787aff601/download/railfac_3.fgb"
   },
   {
    "id": "26bb8ad8-dd2c-4800-9773-ab3897c34581",
    "name": "rail.geojson",
    "size": 155730,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/fd41e7ee-9102-42ce-97d7-52b760f9f061/download/rail.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/829b6aa8-2ba0-4851-89a5-e6ac89ba3f78/download/rail.fgb"
   },
   {
    "id": "424b8d80-10ae-430c-9e2e-9d090faf4828",
    "name": "roadfac_1.geojson",
    "size": 2149363,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/46b44bb9-2c30-4578-8bbd-1e9c940cc413/download/roadfac_1.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/619fe870-a555-405c-9039-20a91637b060/download/roadfac_1.fgb"
   },
   {
    "id": "d6e3de31-9b00-479a-aebd-6ca92614e2ad",
    "name": "roadfac_3.geojson",
    "size": 26272436,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/2169ff11-b60e-4f83-96a7-3e45ccbfe4f2/download/roadfac_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/2fbf3b87-5fc7-4492-aa2a-7f0158a9d02b/download/roadfac_3.fgb"
   },
   {
    "id": "9dbf56c8-1a32-4d31-9917-b04b96e4a964",
    "name": "road.geojson",
    "size": 27930054,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/6134324d-bcd2-4c0c-a9ab-ed744e465b2d/download/road.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/e0864e8a-d913-409e-9128-f90bc67123ce/download/road.fgb"
   },
   {
    "id": "540a96b7-6857-42e7-bbdd-bd461dfd8747",
    "name": "watstr_1.geojson",
    "size": 1339964,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/364d02fe-ce11-4e21-9fc9-3886918c9b4c/download/watstr_1.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/065a9924-9c38-49eb-b44e-d258f69f4860/download/watstr_1.fgb"
   },
   {
    "id": "ac0fc327-de99-4703-830f-45a5f216a83b",
    "name": "watstr_3.geojson",
    "size": 875537,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/8bfc574a-089d-470e-8796-35a173194da4/download/watstr_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/14414b94-428e-40d2-8bc0-e2f3017a8966/download/watstr_3.fgb"
   },
   {
    "id": "8c872227-5415-4337-9c67-90f5fbd6f18d",
    "name": "water_1.geojson",
    "size": 73741,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/4070c52c-8ab5-4866-bc95-19e53fab136a/download/water_1.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/8ea36d2a-c1b3-4598-af20-2ce0c3a8cab3/download/water_1.fgb"
   },
   {
    "id": "d3e46226-08bf-4e2b-8f0c-e1f76eddec67",
    "name": "water_3.geojson",
    "size": 9719116,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/707695c8-5042-4e88-bf7e-d553d1ecaab3/download/water_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/5030348e-5099-4fc8-8531-95fed200bc17/download/water_3.fgb"
   },
   {
    "id": "0d307f90-6480-4d9c-a844-958664f9ba86",
    "name": "veg_1.geojson",
    "size": 12810459,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/8db47181-328f-4365-84cc-cf112460ceb6/download/veg_1.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/faf86acc-d957-4813-9c7d-f3896484fded/download/veg_1.fgb"
   },
   {
    "id": "fcdfd4e7-be3f-4638-9701-e123a10de707",
    "name": "veg_3.geojson",
    "size": 6986524,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/22e906c8-fd87-4639-a955-ce5d6c94a554/download/veg_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/a5e6c978-99f6-418c-bc2f-544846385291/download/veg_3.fgb"
   },
   {
    "id": "33696387-3260-4904-beed-13b436008d7d",
    "name": "contour_1.geojson",
    "size": 4091010,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/afc26c9c-28a0-4fc5-a7ff-fd409533335a/download/contour_1.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/d0153329-7724-485a-882d-498acad0dcdb/download/contour_1.fgb"
   },
   {
    "id": "4b719f73-6bc1-4573-95f0-32cfbacf1cb3",
    "name": "contour_3.geojson",
    "size": 632069865,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/a98a11c2-f944-426f-8cb4-ad1491c7850b/download/contour_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/21389fcc-3c16-4d91-a145-ee6c82cd023d/download/contour_3.fgb"
   },
   {
    "id": "c22eabaa-6872-411a-97a8-9b6718d7ba56",
    "name": "varland_1.geojson",
    "size": 530867,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/e046daa6-4817-429b-9d7a-d9fe1ace7a12/download/varland_1.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/f80dd976-6980-470a-9657-258ea28c18fe/download/varland_1.fgb"
   },
   {
    "id": "dabc26ec-c828-4c27-a968-c42bca1f098b",
    "name": "pubfac.geojson",
    "size": 1367,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/28178571-7a17-4e90-a82f-aba49b279f4e/download/pubfac.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/48ae82a0-7ffe-45b1-a2eb-c3a1851e8feb/download/pubfac.fgb"
   },
   {
    "id": "f0348eca-be6d-4e21-965f-2a8281a1293d",
    "name": "othobj_1.geojson",
    "size": 272166,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/188eade0-6c51-4463-9cd1-29fe0ca14b68/download/othobj_1.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/97af6cff-d4a0-49ca-8dc3-55bb87d99d75/download/othobj_1.fgb"
   },
   {
    "id": "325ea9fd-dfef-46c2-ab0e-1ffca494b65a",
    "name": "othobj_3.geojson",
    "size": 1339401,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/c52f692b-6c6b-4741-b508-b39a2b4c2480/download/othobj_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/027bb2b9-1379-4e3a-b445-be02062edf29/download/othobj_3.fgb"
   },
   {
    "id": "8aa6e4bc-b3dd-44b4-a5fb-a90fe8fa861e",
    "name": "defland_3.geojson",
    "size": 30226703,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/53c085d5-0d5e-48c0-b8b1-cf6e33b9448d/download/defland_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/79164219-8828-454b-9dd1-2f836c5c9b9c/download/defland_3.fgb"
   },
   {
    "id": "6c018d09-aaa5-487b-9be6-7fb4b493e170",
    "name": "slope_1.geojson",
    "size": 1497247,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/0c3dc9a1-33a2-4b05-8f02-9852c8c84478/download/slope_1.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/4a4fa3ef-a4f7-42fa-92f7-388f6817361d/download/slope_1.fgb"
   },
   {
    "id": "4c7107d9-8bf4-4dd8-a518-8c265ab28a1f",
    "name": "slope_3.geojson",
    "size": 176939360,
    "url": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/7d798536-f344-4d19-a3ba-7d12e365fd00/download/slope_3.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/b9230c34-1815-4bac-9c59-8a244bcaf170/download/slope_3.fgb"
   },
   {
    "id": "3dd4d63f-c424-49d2-b9ff-fcf455917e1a",
    "name": "varland_3.geojson",
    "size": 0,
    "url": null,
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/a8fd59a9-a9d6-4d16-a306-0a739191385f/download/varland_3.fgb"
   },
   {
    "id": "0ef7fc9b-0e01-49dc-a658-b8d3cef2aff1",
    "name": "defland_1.geojson",
    "size": 0,
    "url": null,
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/c7008960-4d07-4418-9ec9-a00591be134a/resource/4f5b626d-5def-4619-a96c-89dafd83aebe/download/defland_1.fgb"
   }
  ]
 },
 "相生市農業集落排水図": {
  "kind": "map",
  "group": "地図データ",
  "label": null,
  "category": null,
  "baseColor": "#66A61E",
  "resources": [
   {
    "id": "96cc7aa7-dc32-41f7-adba-8bbdfebf68ef",
    "name": "Manhole.geojson",
    "size": 4329251,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/9c74d0c3-8b0d-458f-a011-9e31349ebd32/download/manhole.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/f806283e-6a43-44f3-9c3f-40bb599f1f4f/download/manhole.fgb"
   },
   {
    "id": "7c54ab44-6c7a-41d8-83e6-9a4cfa7c5ae7",
    "name": "ManholeLeader.geojson",
    "size": 740186,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/4a9f4188-f7ef-421f-b703-cc7c1103fbc5/download/manholeleader.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/34a85af7-1bb7-4ea6-b0af-8464fa519f64/download/manholeleader.fgb"
   },
   {
    "id": "2e9eca63-6510-45e9-9624-a3ab2058ed05",
    "name": "pumpname.geojson",
    "size": 23383,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/0824df62-bd2e-43d7-af00-29488910a958/download/pumpname.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/53a11fd8-687b-43ee-bbf7-5f3d02589ea0/download/pumpname.fgb"
   },
   {
    "id": "bb6dacfd-d178-40a0-9710-8ae519a8b87f",
    "name": "ManholeGroundLevel.geojson",
    "size": 665672,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/5e8342ca-180b-4fd8-8584-e2dea7857627/download/manholegroundlevel.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/926dbb9f-5aee-4f60-bd8f-655e893284db/download/manholegroundlevel.fgb"
   },
   {
    "id": "65e7c773-f073-46c6-b578-7da167eb1b32",
    "name": "pipe.geojson",
    "size": 4800818,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/5fc0d2f5-6e8b-47de-9cea-bacc7f746715/download/pipe.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/d6afc40b-1f85-42ce-bf85-f4e0587fafb5/download/pipe.fgb"
   },
   {
    "id": "5d2439a4-96ff-49ad-b60b-92e31eb31580",
    "name": "PipeLeader.geojson",
    "size": 522088,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/fe3b257c-1414-4cf3-ac94-90ccb4cac540/download/pipeleader.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/c46b37b3-e04b-420f-af8d-b5fec99aa11a/download/pipeleader.fgb"
   },
   {
    "id": "a627a187-abf6-4607-8f3b-f518a946c8af",
    "name": "PipeDiameter.geojson",
    "size": 810144,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/81ef9233-94cd-4c07-b435-32b6fabd066a/download/pipediameter.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/f803464a-b402-4cf1-9ca4-e64eb0829f38/download/pipediameter.fgb"
   },
   {
    "id": "b5d21aab-5770-4bdb-b486-9bb018f4ea30",
    "name": "PipeUpperInvert.geojson",
    "size": 752891,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/f747923f-094d-4826-bbba-45a4e9c6d51e/download/pipeupperinvert.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/37b53292-42f7-41aa-a023-8508e868623d/download/pipeupperinvert.fgb"
   },
   {
    "id": "66ff6bbc-7770-459a-adeb-d34001f83512",
    "name": "PipeLowerInvert.geojson",
    "size": 752866,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/729d9777-20bf-41cf-ba5e-c5321620644b/download/pipelowerinvert.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/7c6903b6-b59a-4446-8d48-f2b2b44439ae/download/pipelowerinvert.fgb"
   },
   {
    "id": "848bceb0-8b6b-435c-b106-cb14f042a162",
    "name": "Basin.geojson",
    "size": 2003858,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/b889b69f-38d3-49f0-a9ee-fbea12556a7b/download/basin.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/2cba5281-0971-476b-8774-541a6104231b/download/basin.fgb"
   },
   {
    "id": "28bb5745-5885-4cd2-a7f3-dde6da2abac5",
    "name": "Lateral.geojson",
    "size": 2161041,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/4f9f9782-98af-4ea3-a8f8-7870ad0a00a7/download/lateral.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/2b69d79d-b7fd-4563-9b4d-1d4e589365d8/download/lateral.fgb"
   },
   {
    "id": "57982dd0-4797-43b2-96ca-1348eede71df",
    "name": "LateralAttribute.geojson",
    "size": 392499,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/c6f20918-223f-4aab-b140-7c6c1f70f8e6/download/lateralattribute.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/4b173644-d005-46ac-aca1-6ffba5798677/download/lateralattribute.fgb"
   },
   {
    "id": "af8b8ecb-eceb-4432-a1a3-048d6762c70b",
    "name": "treatplant.geojson",
    "size": 28843,
    "url": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/50d8b52d-b44a-4d85-8eed-622fc17d4aa2/download/treatplant.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/b0b601cf-70cb-4dcd-be5f-7d1742dd8fc3/resource/4ea1b510-d1fd-454a-8583-94ee155957c5/download/treatplant.fgb"
   }
  ]
 },
 "相生市都市計画図": {
  "kind": "map",
  "group": "地図データ",
  "label": null,
  "category": null,
  "baseColor": "#7570B3",
  "resourceCategory": {
   "zoning.geojson": "用途区分"
  },
  "resources": [
   {
    "id": "50fd3230-1bf1-4aac-9396-3d5cbed17836",
    "name": "urban_park.geojson",
    "size": 86492,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/c0dbf855-09de-4ad5-8d7d-39d66d80ee4f/download/urban_park.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/dcb2b1c7-95ee-4dc1-b734-9c40037d7d70/download/urban_park.fgb"
   },
   {
    "id": "b764bc7e-f975-4110-9a93-ae3ccaaa0ab3",
    "name": "planroad_name.geojson",
    "size": 1476606,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/5a36a7e4-5e50-44ca-b3c0-d12c29a75f5a/download/planroad_name.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/dd5f2cb1-21e5-4ed8-be5a-b7b4ad3f5042/download/planroad_name.fgb"
   },
   {
    "id": "e3cbdfe6-db24-4efc-8006-e9eeae382388",
    "name": "planroad_line.geojson",
    "size": 182230,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/d737ea53-8bc7-40e2-9aec-e0fb1a596cdb/download/planroad_line.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/c834ca6c-ca44-4262-9a34-f1c6583ac72f/download/planroad_line.fgb"
   },
   {
    "id": "c9bb82a9-9974-40e6-9dff-29a727e580cb",
    "name": "planroad_area.geojson",
    "size": 179736,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/dba23183-cc11-48e3-a482-28fe7808c2f8/download/planroad_area.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/fe717a5a-f3f5-402c-8be7-b783f1df5439/download/planroad_area.fgb"
   },
   {
    "id": "f3855b7b-5af7-462d-9278-d7dc02353ccd",
    "name": "urban_fac.geojson",
    "size": 8977,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/72bb6128-939f-4c73-9d94-7f28b30109e4/download/urban_fac.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/ca5a0e92-e7e1-436c-aaa4-c0cba5a31b14/download/urban_fac.fgb"
   },
   {
    "id": "7b3177ad-92ec-49f5-bde7-6643652d7e17",
    "name": "bcrfar_text.geojson",
    "size": 1495255,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/d6cd50a6-44ee-4099-9e7b-0c81ae2f22ed/download/bcrfar_text.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/835b3348-b736-4bb7-a812-8b769698087c/download/bcrfar_text.fgb"
   },
   {
    "id": "2ecc69ac-1d98-4696-92ac-878595b228b5",
    "name": "bcrfar_symbol.geojson",
    "size": 6107906,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/4d2fa78a-6a04-45f4-b74e-acaa9890e04a/download/bcrfar_symbol.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/08c0134c-257e-483e-910e-684ec75afb95/download/bcrfar_symbol.fgb"
   },
   {
    "id": "112b93f3-c5bd-4e55-9be6-576e5313ab91",
    "name": "zoning_bnd.geojson",
    "size": 293548,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/a5034d5b-1a6b-41cc-889d-eefc79c01015/download/zoning_bnd.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/75f702ea-e20c-4ac3-956d-a30fe8329029/download/zoning_bnd.fgb"
   },
   {
    "id": "e9523f8e-0ac4-43c5-9e6f-458de77fc44d",
    "name": "zoning.geojson",
    "size": 328924,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/940d11b2-a2c0-400c-aab0-eda94a68d774/download/zoning.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/577e7c10-5f9a-498f-8c6a-893534451cca/download/zoning.fgb"
   },
   {
    "id": "a9ca0d68-13df-4501-a0ec-2e083175a957",
    "name": "specialdesign.geojson",
    "size": 170459,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/46cb1b32-9df1-42a8-8c39-28e1b40a08e3/download/specialdesign.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/c8e2a363-5f8d-4836-b868-3b203219ff1c/download/specialdesign.fgb"
   },
   {
    "id": "910dbfee-bb00-4dad-8996-24c80e6bb238",
    "name": "portdistrict.geojson",
    "size": 9155,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/f7885f58-2975-431c-996b-9f526efd905f/download/portdistrict.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/806d28e7-80ea-4b2f-9e2d-0a804626cc63/download/portdistrict.fgb"
   },
   {
    "id": "967b31ac-4056-4786-a51a-49938bf303be",
    "name": "districtplan.geojson",
    "size": 20103,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/998e9c62-7fc6-42cb-8fae-d839f4cbc3f5/download/districtplan.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/4ee77da2-6b24-4b0f-aea2-105fa05627a1/download/districtplan.fgb"
   },
   {
    "id": "75167b61-a5de-40e2-bb92-f438d418df14",
    "name": "landreadjustment.geojson",
    "size": 73340,
    "url": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/128bbe5d-0d9f-4179-b6e5-49ba76afd8c8/download/landreadjustment.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bcc0da1f-0e72-4b4a-8c55-493837750280/resource/c3209a59-4405-4ee5-9e64-4b32d0c33e66/download/landreadjustment.fgb"
   }
  ]
 },
 "相生市道路台帳図": {
  "kind": "map",
  "group": "地図データ",
  "label": "路線名",
  "category": null,
  "baseColor": "#D95F02",
  "resources": [
   {
    "id": "884d8765-4e36-419e-babf-ffa4a6015fc1",
    "name": "Expressway.geojson",
    "size": 6585,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/35cd86c8-3d74-4633-a16c-0fb18f3c367d/download/expressway.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/6073a2f0-97ae-439a-8fcc-4841ab4e612d/download/expressway.fgb"
   },
   {
    "id": "329853e0-e16e-4723-8247-0bfcde047470",
    "name": "NationalRoad.geojson",
    "size": 20282,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/992e842b-ec62-4e27-bb74-e13264aedc1d/download/nationalroad.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/79aabbd0-5332-4636-973c-b0fc4c3e3f54/download/nationalroad.fgb"
   },
   {
    "id": "2ceefe8c-e859-4aeb-86f1-ac3e95070e4a",
    "name": "MajorPrefRoad.geojson",
    "size": 23118,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/c29258e7-80a1-4cbe-a8a6-bf875980f41f/download/majorprefroad.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/454030c7-3d87-4cb7-a27a-dd02a0267d6d/download/majorprefroad.fgb"
   },
   {
    "id": "4880924b-c7e7-4d73-af51-9cca04dd6e10",
    "name": "PrefRoad.geojson",
    "size": 31051,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/150d45d3-9d0f-4638-bc3d-9372d14f0bd0/download/prefroad.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/b5ce5c78-4f5b-4933-a06d-19ecb6e93726/download/prefroad.fgb"
   },
   {
    "id": "6e1ab016-262c-4b62-9d20-9be783c5bef9",
    "name": "PrefRoad_Unopened.geojson",
    "size": 1498,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/6733b9c5-80b1-4cdd-acde-fed90a8aa1f1/download/prefroad_unopened.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/1728cc3c-538e-44f4-ba19-1057889cbeac/download/prefroad_unopened.fgb"
   },
   {
    "id": "f343fd31-d8cb-4a06-bd67-ef9ca640029d",
    "name": "MunicipalRoad_Unopened.geojson",
    "size": 5406,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/d0827257-4799-4b1e-9d90-e798a32d39be/download/municipalroad_unopened.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/7d1c170b-1c35-41e1-bf5a-12dcfcc89ed3/download/municipalroad_unopened.fgb"
   },
   {
    "id": "3097e03b-ea34-4672-95c3-4abe4ea4b911",
    "name": "MunicipalRoad.geojson",
    "size": 3881445,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/f8076b3d-7056-49fe-9f23-524b91f3be21/download/municipalroad.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/b715b110-37e8-41d3-ae31-29cdbd618a0f/download/municipalroad.fgb"
   },
   {
    "id": "f133156b-0c66-427d-965e-6cbbb97e924b",
    "name": "RoadSection_No.geojson",
    "size": 10997370,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/fe262ddb-add6-45a8-adef-133f2d278805/download/roadsection_no.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/641890ce-87a8-43dd-b302-2cf5982b5b64/download/roadsection_no.fgb"
   },
   {
    "id": "e1d132c1-7770-4a79-895b-d31fa25d108f",
    "name": "RoadSection_Leader.geojson",
    "size": 807318,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/e9ada44b-8723-43b6-9b8c-1f0b6b98cfb4/download/roadsection_leader.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/49e37109-29d7-429c-914c-c5234b749ffa/download/roadsection_leader.fgb"
   },
   {
    "id": "1e72d772-7364-4b9c-8ef0-95c434a1d615",
    "name": "RoadSection_Area.geojson",
    "size": 18463821,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/ce3538cc-93be-46ed-9425-a422e7c82e6c/download/roadsection_area.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/88d6e1d9-0ef2-423a-bc5a-1ba89005d09a/download/roadsection_area.fgb"
   },
   {
    "id": "2992fe78-3b58-4fdf-845d-b237150dc38e",
    "name": "RoadAnno.geojson",
    "size": 34196743,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/27c35d0e-b0b4-42d3-915e-0c3ac4423e4b/download/roadanno.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/b86f8ac2-fd8e-4da2-b2f3-a97feb442c3c/download/roadanno.fgb"
   },
   {
    "id": "c952c941-d81e-4cd5-9218-379415e0f56a",
    "name": "RoadAnno_Leader.geojson",
    "size": 35868844,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/b5adab31-61e9-4f9a-a516-a9edde9b73ff/download/roadanno_leader.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/24d37a1f-b57c-4696-9a38-1d07c3137c4a/download/roadanno_leader.fgb"
   },
   {
    "id": "c1269f29-1bdf-43dd-94ba-58514675c7fe",
    "name": "RoadCenterline.geojson",
    "size": 5630169,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/6b63f677-f9e3-4e19-99a1-53ea834dbb0e/download/roadcenterline.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/36d8e079-7bec-426a-b3c3-885dea40b922/download/roadcenterline.fgb"
   },
   {
    "id": "36863958-3a9c-4bae-9eb1-0afa5a4ccabb",
    "name": "RoadSidewalk.geojson",
    "size": 1739925,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/4091cb13-ce51-4172-a763-71f0f0c4d605/download/roadsidewalk.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/99ecea05-d1b1-41b0-93fa-44889bf77821/download/roadsidewalk.fgb"
   },
   {
    "id": "622dec6f-dae3-477f-b3e7-4b840149b03a",
    "name": "Roadway.geojson",
    "size": 15823106,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/e83bcaf1-7513-4e8d-986f-0bdb99486380/download/roadway.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/48fd84a5-a798-4c6e-99cf-9179e8e87f3f/download/roadway.fgb"
   },
   {
    "id": "998369e6-caf3-46dc-a53f-3a29d8e2f876",
    "name": "RoadROW.geojson",
    "size": 15821706,
    "url": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/c4446b7e-770e-4b9d-8ada-cc0bd1dca487/download/roadrow.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/3a966563-fcb6-40de-bd03-0ed0707fa57d/resource/7f56eadb-b9f6-4c01-ba74-c100b71ebbc5/download/roadrow.fgb"
   }
  ]
 },
 "相生市農道台帳図": {
  "kind": "map",
  "group": "地図データ",
  "label": null,
  "category": null,
  "baseColor": "#1B9E77",
  "resources": [
   {
    "id": "3a9d7a30-d1f0-4afc-bce3-4798cc4257fc",
    "name": "FarmRoad.geojson",
    "size": 618658,
    "url": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/1f2fefab-46d2-4d87-a2ac-6ea63e5857a9/download/farmroad.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/acf50a0e-8df8-4ad4-92a8-eea03d173456/download/farmroad.fgb"
   },
   {
    "id": "3a996219-68a2-4cd4-b5e0-73c537d5fbe9",
    "name": "FarmRoad_Name_Width.geojson",
    "size": 1712357,
    "url": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/8e350998-c4de-477a-85b2-171ba327629d/download/farmroad_name_width.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/0e96a98c-6217-443d-8693-43874461faa1/download/farmroad_name_width.fgb"
   },
   {
    "id": "100adbca-9ecc-4003-8644-575d6b205455",
    "name": "FarmRoad_Area.geojson",
    "size": 3320936,
    "url": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/408eeddd-0437-40ea-95e6-f882a77d38fc/download/farmroad_area.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/a4159362-4ee7-4dcf-bd69-bc1df1138f59/download/farmroad_area.fgb"
   },
   {
    "id": "866ee347-4cec-412f-a9d9-70cc08eccee9",
    "name": "FarmRoad_Improvement.geojson",
    "size": 2406507,
    "url": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/27b37930-3573-4fd8-94cc-12ac6d666de6/download/farmroad_improvement.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/230913cd-ca1d-4742-b6ae-dd560ecc04b9/download/farmroad_improvement.fgb"
   },
   {
    "id": "c34357e5-2b7b-431c-a935-44f28d9cef3c",
    "name": "FarmRoad_Imp_Leader.geojson",
    "size": 4119748,
    "url": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/bf9c0791-f522-4107-a3cd-a1a959ef3f7b/download/farmroad_imp_leader.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/d3020fa4-86fe-4bdb-bb84-c3587877c5cc/download/farmroad_imp_leader.fgb"
   },
   {
    "id": "8e4c8c22-05e8-49d9-b6f2-900fc46d8ff0",
    "name": "FarmRoad_No.geojson",
    "size": 1448150,
    "url": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/b5d0b5bd-4dee-4411-80a2-95c336628289/download/farmroad_no.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/0cc2aab8-3237-4771-9a89-a5b5fd6a17e5/download/farmroad_no.fgb"
   },
   {
    "id": "cb2eb261-7840-42c6-a983-1d6520989313",
    "name": "FarmRoadCenterline.geojson",
    "size": 701380,
    "url": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/98603c64-8cb3-4fd3-bd9b-0df644385827/download/farmroadcenterline.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/38736f80-eb40-47b9-ac02-b8a776a43394/download/farmroadcenterline.fgb"
   },
   {
    "id": "98730a02-ed56-4c88-a084-d91e18e9a17a",
    "name": "FarmRoadway.geojson",
    "size": 2235053,
    "url": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/94a4c161-153f-45fb-b075-f9d88a3fab2b/download/farmroadway.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/cc45ca4f-68f4-4f03-9da9-09e79b3abde1/download/farmroadway.fgb"
   },
   {
    "id": "d05e64f7-dec8-4729-91d1-47849f7f6696",
    "name": "FarmRoadROW.geojson",
    "size": 2400021,
    "url": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/35603abe-c922-4026-9325-b025e51a23db/download/farmroadrow.geojson",
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/14c78c8e-dfa1-4276-8364-faad0c00bbe1/download/farmroadrow.fgb"
   },
   {
    "id": "8bbea582-407f-46d6-aab4-b5e3c2f6adbe",
    "name": "FarmRoad_Leader.geojson",
    "size": 0,
    "url": null,
    "fgbUrl": "https://www.geospatial.jp/ckan/dataset/bd6d764e-a32a-422b-8ea4-6385a40e9351/resource/fd5effc5-7e68-425d-ba19-c5267e3c2755/download/farmroad_leader.fgb"
   }
  ]
 },
 "相生市子育て施設": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": "種別",
  "resources": [
   {
    "id": "6dd8ee2c-e891-43e6-b950-bac37a186370",
    "name": "相生市子育て施設（GeoJSON）",
    "size": 11063,
    "url": "https://www.geospatial.jp/ckan/dataset/dd79f429-e3f9-448b-b547-1f4724925ca1/resource/d3ff19d1-a1e6-454d-94cb-f42746956b1f/download/aioichildcare.geojson",
    "fgbUrl": null
   }
  ]
 },
 "相生市選挙投票所": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "4862fa4c-e291-4d5a-a0d2-a0ec9dbef9b7",
    "name": "相生市選挙投票所（GeoJSON）",
    "size": 11832,
    "url": "https://www.geospatial.jp/ckan/dataset/9120eda6-fc32-4444-8421-3e93ec113aad/resource/2ae346d0-fd12-43f5-82eb-8e377a92e53a/download/aioipolling-station.geojson",
    "fgbUrl": null
   }
  ]
 },
 "相生市文化財一覧": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "名称",
  "category": "区分1",
  "resources": [
   {
    "id": "4d4cc21c-d5ee-4a98-af41-14b7017b0ac4",
    "name": "相生市文化財（GeoJSON）",
    "size": 10075,
    "url": "https://www.geospatial.jp/ckan/dataset/9019bd98-e705-4365-8545-827cc71942bf/resource/83637ceb-d40b-4daa-8870-b3b9aaa37cd1/download/aioiculturalproperties.geojson",
    "fgbUrl": null
   }
  ]
 },
 "相生市介護施設": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "介護サービス事業所名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "31cd78a3-794e-4b31-ba92-8637560dc2cc",
    "name": "相生市介護施設（GeoJSON）",
    "size": 44010,
    "url": "https://www.geospatial.jp/ckan/dataset/77f6a522-0d77-469b-a6aa-244190e0af78/resource/83a33721-3571-4b6f-8ead-f83d225ffff3/download/aioinursinghome.geojson",
    "fgbUrl": null
   }
  ]
 },
 "相生市公衆トイレ": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "c946e60f-ed76-4e9a-9653-2fcbec0c71bb",
    "name": "相生市公衆トイレ（GeoJSON）",
    "size": 14861,
    "url": "https://www.geospatial.jp/ckan/dataset/2aa5dd6e-ec3f-4e19-ba47-d79e87d18581/resource/ed5673af-ca4b-4e3a-9d26-2f6239f63cf2/download/aioirestroom.geojson",
    "fgbUrl": null
   }
  ]
 },
 "相生市避難施設": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": "備考",
  "resources": [
   {
    "id": "5bb878b8-dea3-43ca-a4eb-a9f9bcafa4c1",
    "name": "相生市避難施設（GeoJSON）",
    "size": 59922,
    "url": "https://www.geospatial.jp/ckan/dataset/a7d567a0-b459-4c4f-9671-c26c3a8846bd/resource/e2e3f482-64c4-41b1-af1a-c6c88a3c6556/download/aioievacuationsite.geojson",
    "fgbUrl": null
   }
  ]
 },
 "相生市AED設置箇所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "01659260-6a90-476b-ba82-3d3632333665",
    "name": "相生市AED設置箇所（GeoJSON）",
    "size": 42187,
    "url": "https://www.geospatial.jp/ckan/dataset/d3977ec9-7f71-47b6-a727-13de02b704cc/resource/0dbde0ff-59fb-4050-a9cd-4e156dafd87b/download/aioiaed.geojson",
    "fgbUrl": null
   }
  ]
 },
 "相生市観光施設": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "9d6a76d2-e0f4-4a80-b9b7-a7111025bf9c",
    "name": "相生市観光施設（GeoJSON）",
    "size": 33912,
    "url": "https://www.geospatial.jp/ckan/dataset/e35e14af-ecb4-4096-af7c-432622619457/resource/b7078e28-dbe5-4286-b0b6-1d5b2f694826/download/aioitouristspot.geojson",
    "fgbUrl": null
   }
  ]
 }
};
