/* 港区オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 港区オープンデータマップ データセット設定
   2026-12-15に東京都オープンデータカタログAPI（港区 organization:t131032）と
   各GeoJSONの実測（サイズ・件数・属性）から生成。
   対象はGeoJSON保有18件のうち、港区側で403（非公開化）だった「港区観光情報」を
   除く17件・43リソース。年度別の新規・廃止・開設・名称変更の部分リストは出さず、
   全件一覧（テーマが分かれるものはテーマごと）を採用。住宅宿泊事業は月次
   スナップショットの最新1件のみ（実行時に最新へ差し替える）。
   label: ポップアップ見出しに使う属性（配列は優先順）
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）。
             resourceCategory はリソース単位の上書き
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "子育て": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": [
   "名称",
   "保育園名"
  ],
  "category": null,
  "baseColor": "#E69F00",
  "resourceCategory": {
   "港区内認可保育園等一覧": "施設種別"
  },
  "resources": [
   {
    "id": "e32c760e-0ead-4656-9962-8eca73531c1c",
    "name": "みなと保育サポート施設",
    "size": 2757,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/43396e92-a7b5-450d-9495-460b393246e4/resource/43badf34-4327-45da-95e5-e6a67c1ea919/download/hoikusupport.json"
   },
   {
    "id": "adc49f91-466c-4f0f-8e01-89c09f042cfa",
    "name": "子育てひろば・子育て関連施設",
    "size": 8183,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/87d466ff-23a8-414f-9d27-1182f9b2a15c/resource/f1a84c3d-2fc0-4987-9630-0ab62d4001c0/download/kosodatehiroba.json"
   },
   {
    "id": "4ee1ddf3-50ca-45f0-a209-3402061703a0",
    "name": "港区内認可保育園等一覧",
    "size": 196227,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/a71499e9-5637-44c5-a473-da0e88f5506d/resource/187bb4fa-a1ba-4dab-bdd1-c18acdc13565/download/hoikuen.json"
   }
  ]
 },
 "港区の薬局情報": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "施設名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "aaff53a1-0530-4033-9251-afc09942f731",
    "name": "薬局一覧",
    "size": 155819,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/a7c5b774-ae57-4269-a90c-46e5d1b4e628/resource/94102172-b435-46b2-9df6-d90470259054/download/yakkyoku.json"
   }
  ]
 },
 "港区の店舗販売業情報": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "施設名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "313f0560-52f6-489b-be97-54e3ad2e834c",
    "name": "医薬品販売業（店舗販売業）一覧",
    "size": 89870,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/e9c32c87-a106-4827-8623-b112f190866b/resource/0d879c8a-67d4-42a9-87a4-abfc3df6a2a8/download/tenpohanbai.json"
   }
  ]
 },
 "港区の診療所情報": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "施設名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "83b9761a-dbf2-41bc-894a-cd331151f02b",
    "name": "診療所一覧",
    "size": 741902,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/1cb38aa1-d066-4a57-b127-aedbdae50124/resource/6dfab8e2-e784-4f64-89a4-f11e513f094b/download/shinryoujyo.json"
   },
   {
    "id": "616f348d-71da-45be-a131-d1e74853edd4",
    "name": "歯科診療所一覧",
    "size": 441352,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/a49bc492-58ee-4ae1-9b6a-39137f6db26c/resource/0c343ba8-ba8c-449d-ac46-6e67bf692cab/download/shinryoujyo_shika.json"
   }
  ]
 },
 "港区の住宅宿泊事業届出情報一覧": {
  "kind": "facility",
  "group": "観光・文化",
  "label": [
   "建物名等",
   "所在地"
  ],
  "category": "地区",
  "baseColor": "#D55E00",
  "latestGeoJson": true,
  "resources": [
   {
    "id": "ad65ffb4-a9e6-455d-90c6-23a8ebd334f2",
    "name": "住宅宿泊事業届出情報一覧（2026年（令和8年）8月31日現在）",
    "size": 847206,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/a5897786-586e-4f35-8670-cb6f9b3c88ba/resource/fa0f076e-3b92-4d9a-9b76-2edb0462ce57/download/jyutakusyukuhaku_202608.json"
   }
  ]
 },
 "港区の施術所情報": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "施設名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "2caa5965-06ab-4310-aafc-49c699d0be58",
    "name": "施術所（あはき）一覧",
    "size": 472714,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/cec1b3c1-bf06-4437-b151-0e71a4ac863e/resource/0c7edaff-3ac5-403d-a806-c6ea5579c205/download/shijutsu_ahaki.json"
   },
   {
    "id": "d98e7887-fc8f-4ba4-b069-ad1d8ebd170a",
    "name": "施術所（柔整）一覧",
    "size": 95519,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/cab0b82f-44d0-40ad-b0b1-d8f6ae7a574f/resource/212fba14-bf5f-45a9-8f5c-04300a1c0f0e/download/shijutsu_jyuusei.json"
   }
  ]
 },
 "港区の公共施設情報": {
  "kind": "facility",
  "group": "施設・行政",
  "label": [
   "タイトル",
   "名称"
  ],
  "category": "分類",
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "6295aa77-c184-49f5-951f-1a0e23461cde",
    "name": "区役所・総合支所",
    "size": 9626,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/74c06ebb-47dd-4fe1-8ba7-a5be60d2a448/resource/f1a1056b-a00e-4c12-8a78-288e0eee7ba0/download/minatokushisetsujoho_kuyakusyo.json"
   },
   {
    "id": "bf1abe9b-c249-4b53-b73f-866c73da79ad",
    "name": "健康・福祉施設",
    "size": 61544,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/31d7a1f7-94c6-4b87-8810-501444c16419/resource/ebf7e974-96f8-4c67-9761-4093da1a72be/download/minatokushisetsujoho_hukusisisetsu.json"
   },
   {
    "id": "bd520c47-edc1-4f13-8989-9789b440a0d3",
    "name": "防災施設・避難場所",
    "size": 95203,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/5ead16f9-7a78-4f9a-a08c-afb66ad06b07/resource/ccd74738-42c5-46f3-ab52-1d9c1fe3b1bd/download/minatokushisetsujoho_hinanjyo.json"
   },
   {
    "id": "c4d94d8e-4298-4e45-ba27-32cb02753ded",
    "name": "環境・清掃・リサイクル施設",
    "size": 7098,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/93db62f3-8126-42ba-a787-656e95c9f14d/resource/e7ad03a3-9113-451e-93b3-e0517f11d385/download/minatokushisetsujoho_kankyou.json"
   },
   {
    "id": "17537a11-6f77-40f1-96a9-0cd72a67c886",
    "name": "学校教育・子どもの施設",
    "size": 219520,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/e41efae9-b652-405c-8ce1-3bbdd423cf6b/resource/0b1be22f-0544-4f38-bb6f-a6ee36721846/download/minatokushisetsujoho_gakkou.json"
   },
   {
    "id": "b17ab7cd-10ba-4b68-9b3d-9a96655c49d4",
    "name": "公園・児童遊園・緑地",
    "size": 126662,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/dc609dcf-892a-4a20-8f74-f62ce9fc806d/resource/00cc9ff3-ae2a-4df8-b581-fe452335fa52/download/minatokushisetsujoho_kouen.json"
   },
   {
    "id": "d5eb58b3-7f42-46cd-8d7c-bff9bd840616",
    "name": "産業・ビジネス支援",
    "size": 1996,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/09afee4d-357d-491e-bb33-bcfd0a6bb028/resource/5bfef8a5-7176-4fcf-9af4-cac7238b9887/download/minatokushisetsujoho_syoukoukaikan.json"
   },
   {
    "id": "fcc1f4ee-db39-4ce9-9335-9d37daa822cf",
    "name": "区民保養施設",
    "size": 1681,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/5f59c8d5-d5e1-4e5f-a722-d74bae42059d/resource/2750d3a2-3c28-4fcb-9e64-3997bbaa93fd/download/minatokushisetsujoho_hoyoujyo.json"
   },
   {
    "id": "f62212b7-00dc-475d-834e-d43b5fb983e5",
    "name": "図書館・文化・スポーツ施設",
    "size": 25216,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/52105970-c407-423c-8827-2cfc229bf864/resource/564fe546-34ed-49b0-a9ad-c571d605d70f/download/minatokushisetsujoho_tosyokan.json"
   },
   {
    "id": "ce22d9e2-cf65-4704-b9a1-c2f4e0bf58b6",
    "name": "区民センター・区民協働施設",
    "size": 20338,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/3502c088-e6a2-4eee-9a3a-b4ea40459d4e/resource/a7d51983-aae2-4de6-89d8-f3e0bc33ac50/download/minatokushisetsujoho_kumincenter.json"
   },
   {
    "id": "5cc17431-a12d-4152-a752-373a83a96c66",
    "name": "駐輪場・駐車場等",
    "size": 37517,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/14400aa6-4ce3-4ac1-8807-43c04ec7b43b/resource/49a3698b-afd5-4d14-bff2-73b406f18e31/download/minatokushisetsujoho_chuusyazyou.json"
   },
   {
    "id": "99d25d9a-6990-4043-841b-70127ee9caeb",
    "name": "複合施設・男女平等参画施設・その他の施設",
    "size": 133880,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/c02688a0-2e85-4637-aa36-edb37b3d010b/resource/305a0d9f-38bd-41cc-9ca6-fdda6dd3662a/download/minatokushisetsujoho_fukugo.json"
   },
   {
    "id": "94b523bd-5b73-43ce-be45-02b019ef272c",
    "name": "公衆便所一覧",
    "size": 14583,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/40418c19-d531-4c1e-bebd-46784f9092dc/resource/4f28d3e5-c8a5-4b41-9a42-f32c9330d585/download/koshubenjoichiran.json"
   }
  ]
 },
 "港区の交通に関する情報": {
  "kind": "facility",
  "group": "交通",
  "label": "名称",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "fa624b99-8cdd-4d37-ad17-ed6f2f8465ee",
    "name": "港区自転車シェアリングポート",
    "size": 125799,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/72c6c41e-1346-4e1c-a1f5-a04819e15a5f/resource/f01fc86c-7cdd-48a4-85ac-2217f0bc7304/download/minato_cyclesharingport.json"
   },
   {
    "id": "7dea20c8-1f21-4be2-bf97-3e4af23f6e9d",
    "name": "港区自転車シェアリング１日パス販売所",
    "size": 1959,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/315147b7-657a-4190-887b-2ce3cb01ec40/resource/be968c15-bb2d-4d06-897c-8b439901e602/download/minato_sharecycle_onedaypass_counter.json"
   }
  ]
 },
 "港区の健康・医療・福祉情報": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "事業所名称",
  "category": "サービス名",
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "9ee3e130-1ca6-49ad-8aa5-a588d408215d",
    "name": "港区内の障害者（児）施設など",
    "size": 37223,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/ffe48a01-b87d-400d-9447-9485b91b04eb/resource/db1075a3-dbad-4c5c-9917-21ddb07f249d/download/minato_syougaisha_shisetsu.json"
   }
  ]
 },
 "港区が設置する住宅の情報": {
  "kind": "facility",
  "group": "施設・行政",
  "label": [
   "施設名",
   "名称"
  ],
  "category": "種類",
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "f3d264c7-74cb-4ca7-9fbc-da826d968d27",
    "name": "区立障害者住宅",
    "size": 1824,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/ebb12510-da7f-481d-8964-92e08ba124d6/resource/25e416a9-256b-4c32-80af-cb397b703e8e/download/kuritsusyogaisyajutaku.json"
   },
   {
    "id": "3c3e3cac-14ee-4195-83db-a2e3597ab4e7",
    "name": "区民向け住宅一覧",
    "size": 9184,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/5321a9aa-e072-4659-af8d-d2c5dfd314d3/resource/3e71399e-7ab8-4e09-aa83-0dd11177a9aa/download/kuminjutaku.json"
   },
   {
    "id": "269c99af-d36e-44f5-9e71-7363ae6c84a1",
    "name": "区立高齢者集合住宅",
    "size": 2904,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/1a945af5-942d-4d7e-a2a7-89b362a9cb7b/resource/0c138140-a4cf-44cb-bfbd-1bbe1134b94d/download/kuritsukoureisyasyugoujutaku.json"
   }
  ]
 },
 "港区AED設置場所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "施設名",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "6db2dcd4-0cea-43ca-8724-61f21b821a31",
    "name": "港区AED設置場所",
    "size": 107454,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/a67952bc-b318-4ab4-a797-187607c4ecf4/resource/3ccd1270-9ea7-481b-a97a-19ca80d22d05/download/minato_aed.json"
   }
  ]
 },
 "港区の選挙に関する情報": {
  "kind": "facility",
  "group": "施設・行政",
  "label": [
   "投票所名",
   "施設名称"
  ],
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "f936d269-7a32-4b1f-8b73-f1aa6647893d",
    "name": "投票所一覧",
    "size": 20589,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/3567c49e-2807-43ce-9e2b-bba88f459480/resource/e3201a1c-153e-440a-a8f4-03fc41856817/download/touhyoujyo.json"
   },
   {
    "id": "482cf963-5ec8-456f-bda3-d6879f300592",
    "name": "不在者投票指定施設",
    "size": 15615,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/ad4b0ece-5300-43fb-8dd6-66e784eeeeb6/resource/ca488788-7432-48aa-9987-1626c5283c94/download/senkyoshiteshisetsu.json"
   }
  ]
 },
 "港区公衆無線ＬＡＮアクセスポイント一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "dd619fbb-4c28-4b45-b501-e04e93e9b41e",
    "name": "港区公衆無線ＬＡＮのアクセスポイント位置情報（Minato_City_Wi-Fi）",
    "size": 34461,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/ec151316-0fbd-4646-8cfa-4039b98be199/resource/685fa9f8-f5ae-4f36-bc2e-d1bda933e5c0/download/131032_public_wireless_lan.json"
   },
   {
    "id": "30ddb94e-f217-4b30-bca5-28cfc279a8c4",
    "name": "港区公衆無線ＬＡＮのアクセスポイント位置情報（Minato_City_Wi-Fi_02）",
    "size": 66825,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/ec151316-0fbd-4646-8cfa-4039b98be199/resource/36a40c59-9b78-49ba-a90b-86c5bdbaa16e/download/131032_public_wireless_lan_02.json"
   }
  ]
 },
 "港区内の大使館情報": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "58af1013-00c7-4067-895c-d1065bb8766f",
    "name": "港区大使館",
    "size": 45268,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/d92ef13b-0a95-4d43-920b-1f2d1dc7d7dc/resource/1bddcae6-79a2-45b8-9774-175f2e9a3ec3/download/minato_taishikan.json"
   }
  ]
 },
 "港区の幼稚園、小・中学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#1B9E77",
  "resourceCategory": {
   "幼稚園": "種別"
  },
  "resources": [
   {
    "id": "b5d512f7-3e78-4505-8afd-7a731b7edcb3",
    "name": "幼稚園",
    "size": 7841,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/58577b28-ed89-49ed-964f-b98c16a3b36c/resource/6d3072f4-4314-4c83-bbe7-2fec6e3691e4/download/youchien.json"
   },
   {
    "id": "afe774ee-05b1-4fdf-9312-2e75e0e12d98",
    "name": "小学校",
    "size": 9448,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/e6a8f3f7-f3bb-4d84-9885-a99da6ff6a32/resource/450f85d4-acf0-4758-8cea-1ae1050f7615/download/syougakkou.json"
   },
   {
    "id": "f67558de-e744-4b1d-9c42-7390fbe006b9",
    "name": "中学校",
    "size": 5035,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/8d2954d0-35bd-475c-8c8f-4699b5b6bf79/resource/fe1c0237-b3f1-48c4-bbf7-308e9a156f8b/download/chuugakkou.json"
   }
  ]
 },
 "港区の防災情報": {
  "kind": "facility",
  "group": "防災・安全",
  "label": [
   "施設名",
   "設置場所"
  ],
  "category": null,
  "baseColor": "#D95F02",
  "resourceCategory": {
   "区民避難場所・福祉避難所情報": "分類",
   "防災行政無線屋外拡声子局設置一覧": "行政管内"
  },
  "resources": [
   {
    "id": "396ba146-0df4-4b4f-a551-6090f9fb5045",
    "name": "区民避難場所・福祉避難所情報",
    "size": 83123,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/b34e36ac-7ea8-4332-801e-eb683eb19435/resource/9638f8a3-a59a-4ab3-ad82-255bc0bdf6f0/download/hinansho.json"
   },
   {
    "id": "c1c7aa95-39fd-4fad-a434-387d9e49df7c",
    "name": "特設災害時公衆電話事前設置場所一覧",
    "size": 97128,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/cdea13a8-12f1-4b9f-844b-e752de0dd3ec/resource/98d310d2-7420-4c9c-8594-45c9c165be26/download/saigaikousyuudennwa.json"
   },
   {
    "id": "8bcb714a-a16c-4fb6-8d68-df7a8eb88151",
    "name": "防災行政無線屋外拡声子局設置一覧",
    "size": 66350,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/4a408949-a7f9-41c4-ba82-9efe2ee2bab1/resource/16d682cc-89ef-45f3-921a-aef62c9ccebe/download/bousaigyouseimusenn.json"
   }
  ]
 },
 "ムスリムの文化に関する情報": {
  "kind": "facility",
  "group": "観光・文化",
  "label": [
   "店舗名",
   "名称"
  ],
  "category": null,
  "baseColor": "#7570B3",
  "resourceCategory": {
   "都内のムスリムフード関連店舗": "分類"
  },
  "resources": [
   {
    "id": "95687a0b-f3ac-4ee8-ad5a-c79f64348f98",
    "name": "都内のムスリムフード関連店舗",
    "size": 20307,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/6f6f21e2-d909-4dda-85d6-196573126743/resource/a3662a09-462d-4da5-b126-9323feebb40c/download/muslimfood.json"
   },
   {
    "id": "7b366441-e69a-433f-a9bf-501870e50891",
    "name": "都内のマスジド情報",
    "size": 4814,
    "url": "https://opendata.city.minato.tokyo.jp/dataset/b2c7549b-1d79-4b55-9753-45cfb1862d6b/resource/66a55665-d3d7-44f2-8be7-4dce2a875f1a/download/masjid.json"
   }
  ]
 }
};
