/* 大分県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大分県オープンデータマップ データセット設定
   2026-12-15にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   対象はGeoJSON保有26件全件（生活系11件＋2021〜2023年更新の自然環境系等15件）。
   自然環境系はテーマが分かれるもの（里山・棚田、特別保護樹林・樹木・巨樹巨木）は
   テーマごとに最新版を採用し、旧版（第4回自然環境調査等）は出さない。
   食品営業許可施設は「全件」のみを対象とする（月別新規25ファイルは出さない）。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "食品営業許可施設一覧": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "施設名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "f493170c-0ef6-486d-ae52-b5b2f5c91704",
    "name": "食品営業許可施設一覧（全件：GeoJSON）",
    "size": 25918371,
    "url": "https://data.bodik.jp/ja/dataset/1b0a322a-6355-4b47-8fe7-478ec1b7d5e9/resource/f493170c-0ef6-486d-ae52-b5b2f5c91704/download/440001_food_business_all.geojson"
   }
  ]
 },
 "公衆無線Wi-Fi（おんせんおおいたWi-Fi）設置箇所一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "0f8e341c-e5fd-4bde-ad67-fb2e683b99fe",
    "name": "おんせんおおいたWi-Fi設置個所 一覧（GeoJSON）",
    "size": 586840,
    "url": "https://data.bodik.jp/ja/dataset/582f44a3-8703-495b-b7e8-dc0965b1fffb/resource/0f8e341c-e5fd-4bde-ad67-fb2e683b99fe/download/440001_public_wireless_lan.geojson"
   }
  ]
 },
 "介護保険指定事業所一覧": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "介護サービス事業所名称",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "c839e79e-991c-4d11-b461-13f16d6e8020",
    "name": "介護保険指定事業所一覧（GeoJSON）",
    "size": 17604827,
    "url": "https://data.bodik.jp/ja/dataset/80e3abbd-5250-4eb2-9617-0d11414cbe91/resource/c839e79e-991c-4d11-b461-13f16d6e8020/download/440001_care_service.geojson"
   }
  ]
 },
 "子育て施設一覧": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": "種別",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "57adbdc2-2a3c-4810-a0c5-66970e80c643",
    "name": "子育て施設一覧（GeoJSON）",
    "size": 2491792,
    "url": "https://data.bodik.jp/ja/dataset/24a78d1a-cf18-4970-b0a1-b608c22037d7/resource/57adbdc2-2a3c-4810-a0c5-66970e80c643/download/440001_preschool.geojson"
   }
  ]
 },
 "開発許可データ": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "開発区域",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "d6339337-5e68-4de3-9a8b-ea55cd421d7d",
    "name": "開発許可データ",
    "size": 1549445,
    "url": "https://data.bodik.jp/dataset/45c40556-a975-4384-9ba5-664850a1d56d/resource/d6339337-5e68-4de3-9a8b-ea55cd421d7d/download/440001_developmentpermitlist.geojson"
   }
  ]
 },
 "大分県河川水位観測データ": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "site_name",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "00844bf0-a156-4a0b-9806-f5af22a5d44c",
    "name": "観測局メタデータ（GeoJSON）",
    "size": 73724,
    "url": "https://data.bodik.jp/ja/dataset/9c745e06-6e50-4e96-9959-26d8c57335c1/resource/00844bf0-a156-4a0b-9806-f5af22a5d44c/download/440001_river_wl_geodata.geojson"
   }
  ]
 },
 "豊の国名水分布": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "505d1019-f551-466f-9dd9-2f4227e8753f",
    "name": "豊の国名水分布",
    "size": 3839,
    "url": "https://data.bodik.jp/ja/dataset/69e66abd-9062-42fe-afe6-150b95d0e07c/resource/505d1019-f551-466f-9dd9-2f4227e8753f/download/440001_oita_13_mei_toyonokunimeisui.json"
   }
  ]
 },
 "大気汚染常時監視観測": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "名称",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "9223bb76-1165-4d65-89db-5490a62c63d4",
    "name": "大気汚染常時監視観測地点",
    "size": 5555,
    "url": "https://data.bodik.jp/ja/dataset/f864926b-f71f-412e-97bf-967ad03c63e7/resource/9223bb76-1165-4d65-89db-5490a62c63d4/download/440001_oita_21_air_taikiosen.json"
   }
  ]
 },
 "教育機関一覧": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "ed8b0205-b630-447a-81f0-5aa0c42b20da",
    "name": "教育機関一覧",
    "size": 90911,
    "url": "https://data.bodik.jp/dataset/9f6cf021-7711-4b38-a157-56b567951cb6/resource/ed8b0205-b630-447a-81f0-5aa0c42b20da/download/440001_educational_institution.geojson"
   }
  ]
 },
 "AED設置状況一覧": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "8fc17e00-ef53-4936-b84b-3cd353d0d146",
    "name": "AED設置状況一覧（GeoJSON）",
    "size": 1719237,
    "url": "https://data.bodik.jp/ja/dataset/7162284d-1626-41d2-b377-979b994f9f59/resource/8fc17e00-ef53-4936-b84b-3cd353d0d146/download/440001_aed.geojson"
   }
  ]
 },
 "大分県有財産一覧（公共施設一覧）": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "e4b93fd4-54c2-49ff-a67c-9cb36af31aee",
    "name": "公共施設一覧（GeoJSON）",
    "size": 4336141,
    "url": "https://data.bodik.jp/ja/dataset/54104a7d-c503-4ffc-84e4-c46a42c1a310/resource/e4b93fd4-54c2-49ff-a67c-9cb36af31aee/download/440001_public_facility.geojson"
   }
  ]
 },
 "大分県自然海浜保全地区": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "名称",
  "category": null,
  "baseColor": "#33A02C",
  "resources": [
   {
    "id": "5bccc1c4-4181-4183-99d4-73640f19c69a",
    "name": "大分県自然海浜保全地区",
    "size": 2955,
    "url": "https://data.bodik.jp/ja/dataset/b562c12c-f35f-45c8-9622-89924a71a763/resource/5bccc1c4-4181-4183-99d4-73640f19c69a/download/440001_oita_28_shizenkaihincoa.json"
   }
  ]
 },
 "重要湿地500": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "名称",
  "category": "湿地タイプ",
  "baseColor": "#1F78B4",
  "resources": [
   {
    "id": "3e2ffe0d-6dae-4596-b0f8-760b0f224516",
    "name": "重要湿地500",
    "size": 2088,
    "url": "https://data.bodik.jp/dataset/3c19cf15-540f-4f9f-a2ff-159aa1224a42/resource/3e2ffe0d-6dae-4596-b0f8-760b0f224516/download/440001_oita_29_wet_jyuuyoushitti500.json"
   }
  ]
 },
 "湿地分布": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "湿地名",
  "category": "県名",
  "baseColor": "#6BAED6",
  "resources": [
   {
    "id": "c1544d69-a350-4590-a508-772c28b5a556",
    "name": "湿地分布（第５回自然環境調査）",
    "size": 64131,
    "url": "https://data.bodik.jp/dataset/90e29090-396f-42db-9d42-97ab6b50243d/resource/c1544d69-a350-4590-a508-772c28b5a556/download/440001_oita_06_swp4.json"
   }
  ]
 },
 "自然環境保全地域": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "地域名",
  "category": "種別",
  "baseColor": "#006D2C",
  "resources": [
   {
    "id": "c795e2a3-d6f6-4b48-b3b6-fb427961f956",
    "name": "大分県自然環境保全地域",
    "size": 7513,
    "url": "https://data.bodik.jp/ja/dataset/156c30da-c82e-47fc-82e6-cba50b9f3c10/resource/c795e2a3-d6f6-4b48-b3b6-fb427961f956/download/440001_oita_11_shizenkankyohozen.json"
   }
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "CSS_NAME",
  "category": null,
  "baseColor": "#969696",
  "resources": [
   {
    "id": "c617e4a8-ea6b-459e-b786-65c02e14243f",
    "name": "塗分け用ポリゴンデータ",
    "size": 8883511,
    "url": "https://data.bodik.jp/ja/dataset/127accbe-c7e5-4f0a-a072-baffd2f205af/resource/c617e4a8-ea6b-459e-b786-65c02e14243f/download/440001oita.geojson"
   }
  ]
 },
 "特別保護地域（温泉規制）": {
  "kind": "facility",
  "group": "自然・環境",
  "label": [
   "備考",
   "市町村名"
  ],
  "category": null,
  "baseColor": "#E31A1C",
  "resources": [
   {
    "id": "fa550a43-acd2-40fe-b1b1-24a36fa027a6",
    "name": "特別保護地域（温泉規制）",
    "size": 8634,
    "url": "https://data.bodik.jp/dataset/cef337a4-a955-4f27-8ad1-b2948b605aef/resource/fa550a43-acd2-40fe-b1b1-24a36fa027a6/download/440001_oita_04_spaonsenkisei.json"
   }
  ]
 },
 "保護地域（150m）（温泉規制図）": {
  "kind": "facility",
  "group": "自然・環境",
  "label": [
   "備考",
   "市町村名"
  ],
  "category": null,
  "baseColor": "#F16913",
  "resources": [
   {
    "id": "59ec5847-0554-4dd5-8cc8-c44bb53aa834",
    "name": "保護地域（150m）（温泉規制図）",
    "size": 37879,
    "url": "https://data.bodik.jp/ja/dataset/13315f95-d242-4338-bd90-e4344fce5f07/resource/59ec5847-0554-4dd5-8cc8-c44bb53aa834/download/440001_oita_04_spa150.json"
   }
  ]
 },
 "保護地域（100m）（温泉規制図）": {
  "kind": "facility",
  "group": "自然・環境",
  "label": [
   "備考",
   "市町村名"
  ],
  "category": null,
  "baseColor": "#FD8D3C",
  "resources": [
   {
    "id": "1bb482c0-261c-4019-8d16-92cf77b46d05",
    "name": "保護地域（100m）（温泉規制図）",
    "size": 12354,
    "url": "https://data.bodik.jp/dataset/052f9568-6c40-4a79-a3ae-613924694515/resource/1bb482c0-261c-4019-8d16-92cf77b46d05/download/440001_oita_04_spa100.json"
   }
  ]
 },
 "自然景観資源": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "名称",
  "category": "類型名",
  "baseColor": "#A65628",
  "resources": [
   {
    "id": "67a06c85-e0a3-4c5f-889d-6bdf3cc74eed",
    "name": "自然景観資源（第3回自然環境保全調査）",
    "size": 84683,
    "url": "https://data.bodik.jp/ja/dataset/b5661f6b-a1a3-4afb-960c-7dccc0a7b5c5/resource/67a06c85-e0a3-4c5f-889d-6bdf3cc74eed/download/440001_oita_03_keikan.json"
   }
  ]
 },
 "公共用水域測定": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "地点名",
  "category": "種別",
  "baseColor": "#08519C",
  "resources": [
   {
    "id": "8cb5364f-6634-4d0f-9929-dd94d528a56a",
    "name": "公共用水域測定地点",
    "size": 29806,
    "url": "https://data.bodik.jp/dataset/2335bbe6-3861-4ce5-8743-b2a645aca359/resource/8cb5364f-6634-4d0f-9929-dd94d528a56a/download/440001_oita_22_koukyousuiiki.json"
   }
  ]
 },
 "藻場分布": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "名称",
  "category": null,
  "baseColor": "#238B45",
  "resources": [
   {
    "id": "69fa43fe-dd2d-4bf6-a9ec-416b7c2b012b",
    "name": "藻場分布（第５回自然環境調査）",
    "size": 628935,
    "url": "https://data.bodik.jp/ja/dataset/9fea8210-d129-4eac-8469-2163ff3a63d3/resource/69fa43fe-dd2d-4bf6-a9ec-416b7c2b012b/download/440001_oita_01_mo5.json"
   }
  ]
 },
 "干潟分布": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "名称",
  "category": null,
  "baseColor": "#D9B166",
  "resources": [
   {
    "id": "5edae319-12fa-4be3-9023-95ddce2620f2",
    "name": "干潟分布（第５回自然環境調査）",
    "size": 177869,
    "url": "https://data.bodik.jp/ja/dataset/a5cf4ada-b0a3-4ff4-afa5-87f399c47aab/resource/5edae319-12fa-4be3-9023-95ddce2620f2/download/440001_oita_02_dr5higa.json"
   }
  ]
 },
 "指定文化財分布": {
  "kind": "facility",
  "group": "観光・文化",
  "label": "名称",
  "category": "カテゴリー",
  "baseColor": "#6A3D9A",
  "resources": [
   {
    "id": "049606d9-331f-4751-8c8c-55a109ba3cbb",
    "name": "指定文化財地点",
    "size": 36017,
    "url": "https://data.bodik.jp/dataset/d7d86c84-bbda-494a-9adc-3c12e1518848/resource/049606d9-331f-4751-8c8c-55a109ba3cbb/download/440001_oita_14_bunkazai_chiten.json"
   }
  ]
 },
 "里山、棚田": {
  "kind": "facility",
  "group": "自然・環境",
  "label": [
   "名称",
   "棚田の名称"
  ],
  "category": null,
  "baseColor": "#66A61E",
  "resources": [
   {
    "id": "cf318a23-4702-4051-9453-f90dfd31fc1d",
    "name": "重要里地里山",
    "size": 11288,
    "url": "https://data.bodik.jp/dataset/006231bf-0cb9-4f09-98b9-8c164b417fe8/resource/cf318a23-4702-4051-9453-f90dfd31fc1d/download/440001_oita_26_sato.json"
   },
   {
    "id": "d2b71e6c-2b02-4903-a1ad-3cde8b6763ac",
    "name": "棚田",
    "size": 1527,
    "url": "https://data.bodik.jp/dataset/006231bf-0cb9-4f09-98b9-8c164b417fe8/resource/d2b71e6c-2b02-4903-a1ad-3cde8b6763ac/download/440001_oita_27_tanada.json"
   }
  ]
 },
 "特別保護樹木・樹木、巨樹巨木分布": {
  "kind": "facility",
  "group": "自然・環境",
  "label": [
   "名称",
   "樹木名"
  ],
  "category": null,
  "baseColor": "#5AAE61",
  "resources": [
   {
    "id": "b836b149-1481-49be-b221-978f29cf96df",
    "name": "特別保護樹林",
    "size": 8017,
    "url": "https://data.bodik.jp/ja/dataset/71bc0f91-ea00-4c78-9867-da6950d15e48/resource/b836b149-1481-49be-b221-978f29cf96df/download/440001_oita_16_hogojyurin01.json"
   },
   {
    "id": "1c7eae55-6090-48d2-869b-af730a5440ce",
    "name": "特別保護樹木",
    "size": 24399,
    "url": "https://data.bodik.jp/ja/dataset/71bc0f91-ea00-4c78-9867-da6950d15e48/resource/1c7eae55-6090-48d2-869b-af730a5440ce/download/440001_oita_16_hogojyumoku02.json"
   },
   {
    "id": "a2161500-a624-4e4d-9c64-9277970c6ff0",
    "name": "巨樹巨木分布（地域）（第６回自然環境調査）",
    "size": 13231,
    "url": "https://data.bodik.jp/ja/dataset/71bc0f91-ea00-4c78-9867-da6950d15e48/resource/a2161500-a624-4e4d-9c64-9277970c6ff0/download/440001_oita_07_big6a.json"
   },
   {
    "id": "bd3e79c7-56df-4ea6-93a8-488c1ccd56b4",
    "name": "巨樹巨木分布（地点）（第６回自然環境調査）",
    "size": 296226,
    "url": "https://data.bodik.jp/ja/dataset/71bc0f91-ea00-4c78-9867-da6950d15e48/resource/bd3e79c7-56df-4ea6-93a8-488c1ccd56b4/download/440001_oita_07_big6p.json"
   }
  ]
 }
};
