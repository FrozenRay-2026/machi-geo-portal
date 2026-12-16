/* 和歌山県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 和歌山県オープンデータマップ データセット設定
   2026-12-15にBODIKカタログAPI（organization:300004）と各GeoJSONの
   実測（サイズ・件数・属性）から生成。対象はGeoJSON保有10件全件。
   GeoJSONの実ファイルは和歌山県の地理情報システム
   （wakayamaken.geocloud.jp）で配信されており、CORSが開いていないため
   同一オリジンの中継（/proxy/data）経由で取得する。同サーバは
   ブラウザ以外のUser-Agentを403で弾くため、中継のUser-Agentは
   Mozilla互換表記にしている（site.jsonのworker.userAgent）。
   テーマが分かれるもの（福祉のまちづくりマップの施設種別、環境保全図の
   測定地点・区域、福祉避難所の障害種別など）はテーマごとにリソースを出す。
   埋蔵文化財包蔵地の引出し線・番号は地図表現用の補助データで属性が
   空のため出さない。
   label: ポップアップ見出しに使う属性（配列は先に値があるもの）
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。 */
window.DATASET_CONFIG = {
 "【和歌山県】福祉のまちづくりマップ掲載公共施設一覧": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "40a09d86-b190-4259-b857-2e9b765b86f1",
    "name": "福祉のまちづくりマップ（官公庁舎等）",
    "size": 321015,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/9/0"
   },
   {
    "id": "9922a596-4061-4996-b2e2-0a68da53429e",
    "name": "福祉のまちづくりマップ（文化施設）",
    "size": 480818,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/9/1"
   },
   {
    "id": "ab6ad4b6-6fdf-41c1-b2f4-4c3914db4c18",
    "name": "福祉のまちづくりマップ（医療施設）",
    "size": 198162,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/9/2"
   },
   {
    "id": "f3e7fac7-b1ea-4c69-8999-277a06dd96bc",
    "name": "福祉のまちづくりマップ（大規模小売店舗）",
    "size": 296714,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/9/3"
   },
   {
    "id": "dfb6acc5-5015-4ac9-9886-6406a930d413",
    "name": "福祉のまちづくりマップ（金融機関_郵便局）",
    "size": 232958,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/9/4"
   },
   {
    "id": "080c74d6-0af7-41c3-b20a-8c551dba895e",
    "name": "福祉のまちづくりマップ（宿泊施設）",
    "size": 88679,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/9/5"
   },
   {
    "id": "828e628f-9e55-4767-8592-83f7e07ec657",
    "name": "福祉のまちづくりマップ（観光関連施設）",
    "size": 89441,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/9/6"
   },
   {
    "id": "98810bce-08fa-4dc9-8f6e-f8f3514f23fb",
    "name": "福祉のまちづくりマップ（トイレ）",
    "size": 214374,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/9/7"
   },
   {
    "id": "64750bb5-b5e2-4170-a4fb-d551f9eafeea",
    "name": "福祉のまちづくりマップ（その他）",
    "size": 192609,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/9/8"
   }
  ]
 },
 "【和歌山県】わかやま子育て支援パスポート協賛店": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "店舗名",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "c7bf62a8-e32b-4c8a-b144-0950ca17bf1a",
    "name": "わかやま子育て支援パスポート協賛店",
    "size": 559801,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/14/0"
   }
  ]
 },
 "【和歌山県】地価調査・地価公示調査": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "基準地番号・標準地番号(最新年)",
  "category": "用途",
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "3b331116-78b3-4ef4-b0fb-12311149b6a1",
    "name": "地価調査（廃止地点）（平成５年～）",
    "size": 221900,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/3/0"
   },
   {
    "id": "9574e846-084c-46cd-8b2b-2c86ca43f50b",
    "name": "地価調査（平成５年～）",
    "size": 297185,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/3/1"
   },
   {
    "id": "ca589832-b52a-4584-a207-2c6886b88c14",
    "name": "地価公示（廃止地点）（平成５年～）",
    "size": 90465,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/3/2"
   },
   {
    "id": "c63c7028-b19c-4562-97f2-32c16fa7e130",
    "name": "地価公示（平成５年～）",
    "size": 260714,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/3/3"
   }
  ]
 },
 "和歌山県環境保全図": {
  "kind": "facility",
  "group": "自然・環境",
  "label": [
   "name",
   "地点名称",
   "水浴場名称",
   "NAME"
  ],
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "16479710-4b6a-4980-b335-265e77c35caa",
    "name": "大気汚染監視測定局（県・市・町）",
    "size": 5959,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/18"
   },
   {
    "id": "a8882e2a-e3b5-4fcc-ba04-4111269bfb07",
    "name": "大気汚染発生源監視局",
    "size": 1556,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/19"
   },
   {
    "id": "1272befb-1de2-453f-961c-319de0213525",
    "name": "水質測定地点（河川）",
    "size": 56076,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/16"
   },
   {
    "id": "3b92b174-f19e-467b-bf63-4713987c251f",
    "name": "水質測定地点（海域）",
    "size": 45049,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/17"
   },
   {
    "id": "d5587102-9a7c-4389-9044-ee9ead44fa55",
    "name": "水浴場水質調査地点",
    "size": 6736,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/15"
   },
   {
    "id": "75e22b27-a7e0-4f25-9c50-216b0a5f45b1",
    "name": "ダイオキシン類測定地点（水質）",
    "size": 21514,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/14"
   },
   {
    "id": "2932246e-b721-4b8e-9ef6-dfa586feb768",
    "name": "ダイオキシン類測定地点（底質）",
    "size": 21143,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/13"
   },
   {
    "id": "4ab30669-c697-4913-9cc5-f1924425ed8b",
    "name": "水質環境基準（河川_BOD)",
    "size": 8151438,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/6"
   },
   {
    "id": "3c94548e-a685-40b3-9b31-d25abe504495",
    "name": "水質環境基準（河川_水生生物)",
    "size": 7727223,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/7"
   },
   {
    "id": "b46a7caf-d52a-42dd-ace2-86d85d16fcf3",
    "name": "水質環境基準（海域_COD)",
    "size": 3003369,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/8"
   },
   {
    "id": "2fe936ac-b205-4946-bcc9-7da96d169bf0",
    "name": "水質環境基準（海域_窒素・りん)",
    "size": 2271822,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/9"
   },
   {
    "id": "ada14796-beb5-472b-8994-eb7ee9c0fcf1",
    "name": "水質環境基準（海域_水生生物)",
    "size": 571112,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/10"
   },
   {
    "id": "7d223282-93eb-4fd6-a2fb-b8240e7e18c4",
    "name": "湖沼等の水質調査地点（集水域）",
    "size": 759687,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/11"
   },
   {
    "id": "62dad73d-8641-4e5e-b40e-eeb9ac639f9e",
    "name": "湖沼等の水質調査地点",
    "size": 3197,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/12"
   },
   {
    "id": "fd21d4cf-8547-4a5e-95f9-8e24a6e0aa87",
    "name": "瀬戸法適用地域（面）",
    "size": 520070,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/3"
   },
   {
    "id": "9f6306bb-31d8-4531-aca2-844582c253f7",
    "name": "瀬戸法適用地域（線）",
    "size": 284257,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/4"
   },
   {
    "id": "54eb7e9d-a3cd-4385-a886-de35a43fbd08",
    "name": "硫黄酸化物・光化学オキシダント",
    "size": 1282802,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/0"
   },
   {
    "id": "976a9e8b-0f1a-4e33-b518-24d5ae4ff06b",
    "name": "国立・国定公園",
    "size": 2350286,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/1"
   },
   {
    "id": "5b9c1ce7-ab73-446a-ae22-c716ad72fb7b",
    "name": "県立自然公園",
    "size": 3154455,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/2"
   },
   {
    "id": "ff30bad2-7894-402b-aadc-603e72df5c2d",
    "name": "ラムサール条約湿地串本沿岸地域",
    "size": 336990,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/28/5"
   }
  ]
 },
 "【和歌山県】屋外広告物規制概要図": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "名称",
  "category": "規制内容",
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "463e49b5-19fe-48d7-ab47-d28a91846a0d",
    "name": "禁止地域",
    "size": 4095084,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/27/4"
   },
   {
    "id": "28a110eb-8ae5-45f0-bac4-a0b068af01be",
    "name": "第１種地域",
    "size": 4822128,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/27/2"
   },
   {
    "id": "2c9a973f-bea3-4c87-9126-d613705e84c2",
    "name": "第２種地域",
    "size": 9198874,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/27/0"
   },
   {
    "id": "58a682d1-c924-4105-84d1-71aecb164522",
    "name": "第３種地域",
    "size": 1011728,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/27/1"
   },
   {
    "id": "183d6dae-5090-437d-a950-30b5692fe629",
    "name": "特定景観形成地域",
    "size": 4900348,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/27/3"
   }
  ]
 },
 "【和歌山県】特定景観形成地域": {
  "kind": "facility",
  "group": "まちづくり",
  "label": [
   "眺望点名称",
   "特定景観形"
  ],
  "category": "区分",
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "fcecb3a8-0bf3-4867-abcf-f0901f463ef2",
    "name": "特定景観形成地域",
    "size": 7775345,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/26/7"
   },
   {
    "id": "d7c082cc-154b-4291-9065-d14c7f15ae47",
    "name": "バッファゾーン（世界遺産緩衝地帯）",
    "size": 2222732,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/26/0"
   },
   {
    "id": "fb299a35-c70b-434b-8d13-907b481c780b",
    "name": "天野集落",
    "size": 150781,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/26/1"
   },
   {
    "id": "697ad104-976b-457d-9457-dd5a16310f59",
    "name": "国道、歩行者動線等沿線",
    "size": 3700428,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/26/2"
   },
   {
    "id": "f16d7514-4f6c-4243-a49c-98d6b0c2d3b5",
    "name": "その他の地域",
    "size": 10844112,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/26/3"
   },
   {
    "id": "669ca7d6-253a-4395-adcf-b605557a2511",
    "name": "眺望点",
    "size": 13542,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/26/8"
   },
   {
    "id": "7613c5d2-864a-421a-9f87-e1aa29f167de",
    "name": "登録資産（コア）面",
    "size": 39401,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/26/5"
   },
   {
    "id": "cdf74303-d106-4be2-9fae-79d984009b14",
    "name": "登録資産（コア）線",
    "size": 608632,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/26/6"
   },
   {
    "id": "9ff99239-be1b-439d-9ad4-4f29453597ca",
    "name": "歩行者動線",
    "size": 755041,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/26/4"
   }
  ]
 },
 "【和歌山県】埋蔵文化財包蔵地所在地図": {
  "kind": "facility",
  "group": "観光・文化",
  "label": [
   "遺跡名",
   "名称006"
  ],
  "category": null,
  "baseColor": "#F0E442",
  "resources": [
   {
    "id": "3426ad2e-f87b-4807-b7c7-9efac01aec87",
    "name": "埋蔵文化財包蔵地（面）",
    "size": 11251452,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/4/1"
   },
   {
    "id": "b38a9da2-d0bc-483f-87f8-29498b613014",
    "name": "史跡_名勝_天然記念物（面）",
    "size": 2022326,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/4/3"
   },
   {
    "id": "cb841834-cb6b-4e38-8e7e-879839b1f0d1",
    "name": "史跡_名勝_天然記念物（参詣道・水路）",
    "size": 973927,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/4/4"
   }
  ]
 },
 "【和歌山県】和歌山県内の道路規制情報": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "規制区間（路線名）",
  "category": "規制内容（規制原因_大区分）",
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "e2eb3bf1-c42c-438a-a0b2-9704914bdd34",
    "name": "道路規制情報",
    "size": 313287,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/7/0"
   }
  ]
 },
 "【和歌山県】異常気象時の道路規制": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "路線名",
  "category": "危険内容",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "fe59aea7-6c79-4a0b-af0c-305866176b9d",
    "name": "異常気象時通行規制情報",
    "size": 23349,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/13/1"
   }
  ]
 },
 "【和歌山県】障害特性に配慮した福祉避難所": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "32542174-431b-4ac8-8db3-0602a43deeb1",
    "name": "福祉避難所",
    "size": 126167,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/12/0"
   },
   {
    "id": "34e71a1c-ffe6-445d-9038-105099a97f66",
    "name": "肢体不自由",
    "size": 72028,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/12/1"
   },
   {
    "id": "c663e547-7897-4806-b66c-1c75c13c695c",
    "name": "視覚障害",
    "size": 55852,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/12/3"
   },
   {
    "id": "43858e8e-101e-4e7a-a773-67dd67d762f6",
    "name": "聴覚障害",
    "size": 53977,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/12/2"
   },
   {
    "id": "e57a7568-5978-4f9c-b6a4-2f312c28cae6",
    "name": "知的障害",
    "size": 54558,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/12/4"
   },
   {
    "id": "facc1b20-d561-4916-824a-b876fad37ece",
    "name": "精神障害",
    "size": 47541,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/12/5"
   },
   {
    "id": "ba79abb7-3f6a-4d7c-860b-7a6db61ff77c",
    "name": "発達障害",
    "size": 38276,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/12/6"
   },
   {
    "id": "b1d86b80-c408-46b1-b78a-87736471dbea",
    "name": "その他",
    "size": 11485,
    "url": "https://wakayamaken.geocloud.jp/webgis/OpenData/Download/GeoJSON/12/7"
   }
  ]
 }
};
