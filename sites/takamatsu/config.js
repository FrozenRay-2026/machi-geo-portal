/* 高松市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 高松市オープンデータマップ データセット設定
   2026-12-15に高松市CKANカタログ（opendata.smartcity-takamatsu.jp/ckan）の
   package_search（res_format:GeoJSON）実測から生成。対象はGeoJSON保有78件全件
   （全てポイント）。GitHub版83件との差分5件はCKAN未掲載のため対象外。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て割り当て）
   resources[].id: CKANリソースID。urlはCKAN登録のGeoJSON実URL
   （opendata.takamatsu-fact.com配信）。実行時にカタログAPIの最新情報へ差し替える。 */
window.DATASET_CONFIG = {
 "イベント情報": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "行事名",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "39b0b8fc-179a-463a-adcb-0f65928b6e97",
    "name": "イベント情報（GeoJSON）",
    "size": 49365,
    "url": "https://opendata.takamatsu-fact.com/events/data.geojson"
   }
  ]
 },
 "医療機関": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "10238695-c9e2-4580-b8a4-981bb6aa0e1b",
    "name": "医療機関（GeoJSON）",
    "size": 359466,
    "url": "https://opendata.takamatsu-fact.com/hospital/data.geojson"
   }
  ]
 },
 "幼稚園": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "635a400e-1603-4ac6-b949-9644e1e49d5f",
    "name": "幼稚園（GeoJSON）",
    "size": 24682,
    "url": "https://opendata.takamatsu-fact.com/kindergarten/data.geojson"
   }
  ]
 },
 "保育施設等": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "3bcb963a-4b48-4bfc-bab3-866de319d72d",
    "name": "保育施設等（GeoJSON）",
    "size": 72135,
    "url": "https://opendata.takamatsu-fact.com/nursery_school/data.geojson"
   }
  ]
 },
 "AED設置場所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "name",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "8bd0ad5c-c0bc-4b66-8991-be3fd072863c",
    "name": "AED設置場所（GeoJSON）",
    "size": 187580,
    "url": "https://opendata.takamatsu-fact.com/aed_location/data.geojson"
   }
  ]
 },
 "投票所一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "175c6f7a-252e-498d-86f6-166fe1bb50ae",
    "name": "投票所一覧（GeoJSON）",
    "size": 27574,
    "url": "https://opendata.takamatsu-fact.com/polling_place_list/data.geojson"
   }
  ]
 },
 "環境施設": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "f9c0273b-e8ae-40b8-a2f6-0f997ca6ea1f",
    "name": "環境施設（GeoJSON）",
    "size": 2620,
    "url": "https://opendata.takamatsu-fact.com/environmental_facilities/data.geojson"
   }
  ]
 },
 "市民活動・男女共同参画施設": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "2b7f9e0b-1840-478a-b91b-e8721cedb7eb",
    "name": "市民活動・男女共同参画施設（GeoJSON）",
    "size": 1765,
    "url": "https://opendata.takamatsu-fact.com/citizen_activity_facility/data.geojson"
   }
  ]
 },
 "社会福祉協議会": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "06b8b399-6cc5-42ec-9154-2234b97730a9",
    "name": "社会福祉協議会（GeoJSON）",
    "size": 3060,
    "url": "https://opendata.takamatsu-fact.com/welfare_hall/data.geojson"
   }
  ]
 },
 "商店街通行量情報": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "e248c660-3853-404e-b260-1872987e6313",
    "name": "商店街通行量情報（GeoJSON）",
    "size": 3695,
    "url": "https://opendata.takamatsu-fact.com/shopping_street_traffic_information/data.geojson"
   }
  ]
 },
 "病児・病後児保育施設": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "ce0cc69a-05c6-4c3f-8db4-2868814f7c83",
    "name": "病児・病後児保育施設（GeoJSON）",
    "size": 4626,
    "url": "https://opendata.takamatsu-fact.com/infant_childcare_facility/data.geojson"
   }
  ]
 },
 "地域子育て支援拠点": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "d78d442e-e7d2-4d41-8f05-5588399d0703",
    "name": "地域子育て支援拠点（GeoJSON）",
    "size": 6945,
    "url": "https://opendata.takamatsu-fact.com/regional_child_rearing_support_base/data.geojson"
   }
  ]
 },
 "津波避難ビル": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "name",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "ecd80a1a-ad85-4ac6-8cde-149d9e2dd6f3",
    "name": "津波避難ビル（GeoJSON）",
    "size": 30341,
    "url": "https://opendata.takamatsu-fact.com/tsunami_evacuation_building/data.geojson"
   }
  ]
 },
 "ホール": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "62b0b60d-8380-406e-bfc3-14b1648b5da3",
    "name": "ホール（GeoJSON）",
    "size": 1011,
    "url": "https://opendata.takamatsu-fact.com/hole/data.geojson"
   }
  ]
 },
 "文化財": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "e2721e58-3d63-4c0b-9b36-50702719fed7",
    "name": "文化財（GeoJSON）",
    "size": 155661,
    "url": "https://opendata.takamatsu-fact.com/cultural_property/data.geojson"
   }
  ]
 },
 "歴史・民俗施設": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "1980b7ed-1dd3-4077-817c-3f3ec3a9e007",
    "name": "歴史・民俗施設（GeoJSON）",
    "size": 3438,
    "url": "https://opendata.takamatsu-fact.com/folklore_facility/data.geojson"
   }
  ]
 },
 "保健所・保健センター": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "e72aec3f-22bb-4dd8-ae77-63b0264ddf5c",
    "name": "保健所・保健センター（GeoJSON）",
    "size": 5601,
    "url": "https://opendata.takamatsu-fact.com/health_center/data.geojson"
   }
  ]
 },
 "観光施設": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "3f40b8bc-2cc4-4169-9116-785f0cfca48c",
    "name": "観光施設（GeoJSON）",
    "size": 28500,
    "url": "https://opendata.takamatsu-fact.com/tourist_facilities/data.geojson"
   }
  ]
 },
 "市営住宅": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "09d4df9b-b83d-4fee-9dd2-7230af591754",
    "name": "市営住宅（GeoJSON）",
    "size": 9437,
    "url": "https://opendata.takamatsu-fact.com/municipal_housing/data.geojson"
   }
  ]
 },
 "老人福祉施設": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "e3abd72b-fabb-41c9-bb7b-6390df680e94",
    "name": "老人福祉施設（GeoJSON）",
    "size": 23458,
    "url": "https://opendata.takamatsu-fact.com/elderly_welfare_facility/data.geojson"
   }
  ]
 },
 "地域包括支援センター": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "c376388a-63cc-4474-ac5b-f9133adb780e",
    "name": "地域包括支援センター（GeoJSON）",
    "size": 4485,
    "url": "https://opendata.takamatsu-fact.com/regional_comprehensive_support_center/data.geojson"
   }
  ]
 },
 "消防屯所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "name",
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "0cf33d5e-bd98-4bfd-a89d-171f4cc1fb26",
    "name": "消防屯所（GeoJSON）",
    "size": 33102,
    "url": "https://opendata.takamatsu-fact.com/fire_brigade/data.geojson"
   }
  ]
 },
 "公衆トイレ": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "8c814146-e769-4f48-9b05-f9b994d73739",
    "name": "公衆トイレ（GeoJSON）",
    "size": 142885,
    "url": "https://opendata.takamatsu-fact.com/public_toilet/data.geojson"
   }
  ]
 },
 "市民防災センター": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "name",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "a6f7daa5-e7ad-4cec-aff1-0ab24a2ec48c",
    "name": "市民防災センター（GeoJSON）",
    "size": 612,
    "url": "https://opendata.takamatsu-fact.com/citizen_disaster_prevention_center/data.geojson"
   }
  ]
 },
 "消防署・消防出張所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "name",
  "category": null,
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "b1cbee6f-02a6-4835-82ff-6559e07d3abc",
    "name": "消防署・消防出張所（GeoJSON）",
    "size": 4719,
    "url": "https://opendata.takamatsu-fact.com/fire_station/data.geojson"
   }
  ]
 },
 "小規模多機能型居宅介護施設": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "979e79fd-7830-40c5-bf8c-169e23b4e647",
    "name": "小規模多機能型居宅介護施設（GeoJSON）",
    "size": 4320,
    "url": "https://opendata.takamatsu-fact.com/nursing_home/data.geojson"
   }
  ]
 },
 "グループホーム": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "d3f74e1f-4c4c-4d7a-8b80-edd6330bd51e",
    "name": "グループホーム（GeoJSON）",
    "size": 19168,
    "url": "https://opendata.takamatsu-fact.com/group_home/data.geojson"
   }
  ]
 },
 "農業施設一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "40787117-fdc9-4435-8f0a-9d187620c946",
    "name": "農業施設一覧（GeoJSON）",
    "size": 5134,
    "url": "https://opendata.takamatsu-fact.com/agricultural_facilities_list/data.geojson"
   }
  ]
 },
 "農業体験施設": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "9244e330-9759-4268-8dbd-fdf5ae3fdfd9",
    "name": "農業体験施設（GeoJSON）",
    "size": 579,
    "url": "https://opendata.takamatsu-fact.com/agricultural_experience_facility/data.geojson"
   }
  ]
 },
 "その他福祉施設": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "9b2f4909-32af-4901-856f-594ffbef34b2",
    "name": "その他福祉施設（GeoJSON）",
    "size": 2105,
    "url": "https://opendata.takamatsu-fact.com/other_welfare_facilities/data.geojson"
   }
  ]
 },
 "老人いこいの家など": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "05be1650-0e1c-4324-802f-ed7a7dc0cdc7",
    "name": "老人いこいの家など（GeoJSON）",
    "size": 4042,
    "url": "https://opendata.takamatsu-fact.com/elderly_wedding_house/data.geojson"
   }
  ]
 },
 "使用済小型家電リサイクルBOX設置場所一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "ebe506fc-57da-4db5-b454-142c5dcd1b19",
    "name": "使用済小型家電リサイクルBOX設置場所一覧（GeoJSON）",
    "size": 5638,
    "url": "https://opendata.takamatsu-fact.com/recycling_box_installation_location/data.geojson"
   }
  ]
 },
 "道の駅一覧": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "f44ac9ec-fe76-4b75-b262-90a981cfd1d9",
    "name": "道の駅一覧（GeoJSON）",
    "size": 2797,
    "url": "https://opendata.takamatsu-fact.com/road_station_list/data.geojson"
   }
  ]
 },
 "大学": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "d8d404ea-8a08-4371-a519-fd847a375bf9",
    "name": "大学（GeoJSON）",
    "size": 1330,
    "url": "https://opendata.takamatsu-fact.com/university/data.geojson"
   }
  ]
 },
 "下水道施設": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "65064586-e0eb-4c0d-ae0c-bcc3373ffb3b",
    "name": "下水道施設（GeoJSON）",
    "size": 1442,
    "url": "https://opendata.takamatsu-fact.com/sewer_facility/data.geojson"
   }
  ]
 },
 "農村公園": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "ca996bce-66e0-40db-9fa1-5fcb5111ec89",
    "name": "農村公園（GeoJSON）",
    "size": 4891,
    "url": "https://opendata.takamatsu-fact.com/rural_park/data.geojson"
   }
  ]
 },
 "民間放課後児童クラブ": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "671436a3-ffc5-4350-85b3-9e8894982a8d",
    "name": "民間放課後児童クラブ（GeoJSON）",
    "size": 41298,
    "url": "https://opendata.takamatsu-fact.com/children_club/data.geojson"
   }
  ]
 },
 "ため池一覧": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "name",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "76ae325a-5460-4fb9-8557-9d8137fbdab9",
    "name": "ため池一覧（GeoJSON）",
    "size": 179918,
    "url": "https://opendata.takamatsu-fact.com/reservoir_list/data.geojson"
   }
  ]
 },
 "市立駐輪場": {
  "kind": "facility",
  "group": "交通",
  "label": "name",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "d7218761-6dea-42cd-b03a-b414ee8ac9be",
    "name": "市立駐輪場（GeoJSON）",
    "size": 1882,
    "url": "https://opendata.takamatsu-fact.com/city_bicycle_parking/data.geojson"
   }
  ]
 },
 "市立駐車場": {
  "kind": "facility",
  "group": "交通",
  "label": "name",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "ec3c9a60-4a9f-4c0f-b95a-55f5fd5d4fe0",
    "name": "市立駐車場（GeoJSON）",
    "size": 3681,
    "url": "https://opendata.takamatsu-fact.com/municipal_parking/data.geojson"
   }
  ]
 },
 "市役所・市民サービスセンター": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "f7699e35-5b09-4056-a033-87f70bb06087",
    "name": "市役所・市民サービスセンター（GeoJSON）",
    "size": 1374,
    "url": "https://opendata.takamatsu-fact.com/citizen_service_center/data.geojson"
   }
  ]
 },
 "支所・連絡事務所": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "642a93e5-312c-4c80-8787-d65972af3783",
    "name": "支所・連絡事務所（GeoJSON）",
    "size": 2971,
    "url": "https://opendata.takamatsu-fact.com/branch/data.geojson"
   }
  ]
 },
 "出張所": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "ed078561-3b92-4aa6-87bd-2d75254e34fa",
    "name": "出張所（GeoJSON）",
    "size": 10908,
    "url": "https://opendata.takamatsu-fact.com/branch_office/data.geojson"
   }
  ]
 },
 "水道施設": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "dfca9cc5-d9f9-497b-b879-b520af884ea3",
    "name": "水道施設（GeoJSON）",
    "size": 3893,
    "url": "https://opendata.takamatsu-fact.com/water_supply_facility/data.geojson"
   }
  ]
 },
 "自転車保管所": {
  "kind": "facility",
  "group": "交通",
  "label": "name",
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "e3abc4e2-0135-4028-9e84-34b5dcadb910",
    "name": "自転車保管所（GeoJSON）",
    "size": 453,
    "url": "https://opendata.takamatsu-fact.com/bicycle_storage/data.geojson"
   }
  ]
 },
 "レンタサイクルポート": {
  "kind": "facility",
  "group": "交通",
  "label": "name",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "828120a2-71fe-4abc-a787-d689afe770aa",
    "name": "レンタサイクルポート（GeoJSON）",
    "size": 3389,
    "url": "https://opendata.takamatsu-fact.com/bictcle_rental_port/data.geojson"
   }
  ]
 },
 "その他子育て支援施設": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "703d2f53-6014-45e0-8da0-88f63dbe7385",
    "name": "その他子育て支援施設（GeoJSON）",
    "size": 866,
    "url": "https://opendata.takamatsu-fact.com/other_child_care_support_facility/data.geojson"
   }
  ]
 },
 "児童館など": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "9149bfea-e4b8-49c6-8e59-768a521e456e",
    "name": "児童館など（GeoJSON）",
    "size": 3759,
    "url": "https://opendata.takamatsu-fact.com/childrens_hall/data.geojson"
   }
  ]
 },
 "中学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "b7065c90-5954-4f08-95ff-659d044fb937",
    "name": "中学校（GeoJSON）",
    "size": 8270,
    "url": "https://opendata.takamatsu-fact.com/middle_school/data.geojson"
   }
  ]
 },
 "小学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "74027491-ef82-47ef-99ca-5a538d93908f",
    "name": "小学校（GeoJSON）",
    "size": 15837,
    "url": "https://opendata.takamatsu-fact.com/primary_school/data.geojson"
   }
  ]
 },
 "生涯学習施設": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "935c042c-51f9-44f7-9284-02710cc617b7",
    "name": "生涯学習施設（GeoJSON）",
    "size": 1167,
    "url": "https://opendata.takamatsu-fact.com/lifelong_learning_facility/data.geojson"
   }
  ]
 },
 "図書館": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "2cc7af8d-8792-4ba9-8170-7e9c6592eb8f",
    "name": "図書館（GeoJSON）",
    "size": 3169,
    "url": "https://opendata.takamatsu-fact.com/library/data.geojson"
   }
  ]
 },
 "グラウンド": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "b9dee330-e00b-42af-9965-e21342a9eba6",
    "name": "グラウンド（GeoJSON）",
    "size": 3800,
    "url": "https://opendata.takamatsu-fact.com/ground/data.geojson"
   }
  ]
 },
 "その他スポーツ施設": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "25895488-5cbd-4eab-9333-16a486a84aaa",
    "name": "その他スポーツ施設（GeoJSON）",
    "size": 3110,
    "url": "https://opendata.takamatsu-fact.com/other_sports_facilities/data.geojson"
   }
  ]
 },
 "プール": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "72326d46-b3e8-42de-b667-f0740b8dc105",
    "name": "プール（GeoJSON）",
    "size": 2812,
    "url": "https://opendata.takamatsu-fact.com/pool/data.geojson"
   }
  ]
 },
 "テニスコート": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "40eaba6a-8c6f-47bb-b0c8-4d4ebf384e5a",
    "name": "テニスコート（GeoJSON）",
    "size": 4531,
    "url": "https://opendata.takamatsu-fact.com/tennis_court/data.geojson"
   }
  ]
 },
 "体育館・武道館": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "8048337b-b4ee-4fad-82b7-0a333ba44936",
    "name": "体育館・武道館（GeoJSON）",
    "size": 4477,
    "url": "https://opendata.takamatsu-fact.com/gymnasium/data.geojson"
   }
  ]
 },
 "公園": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "ebabc0a3-bd87-48f5-b765-eea91c3674e7",
    "name": "公園（GeoJSON）",
    "size": 76020,
    "url": "https://opendata.takamatsu-fact.com/park/data.geojson"
   }
  ]
 },
 "野球場ほか": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "8bde0fef-44c0-43c3-8bb1-2883206b5aae",
    "name": "野球場ほか（GeoJSON）",
    "size": 1728,
    "url": "https://opendata.takamatsu-fact.com/baseball_ground_other/data.geojson"
   }
  ]
 },
 "陸上競技場": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "5841b72d-0195-4e2c-9ac5-98f25e6ecd00",
    "name": "陸上競技場（GeoJSON）",
    "size": 573,
    "url": "https://opendata.takamatsu-fact.com/athletics_stadium/data.geojson"
   }
  ]
 },
 "美術館": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "name",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "067a6a7c-2d33-4a93-b3b3-58d94a54ee6c",
    "name": "美術館（GeoJSON）",
    "size": 1150,
    "url": "https://opendata.takamatsu-fact.com/amuseum/data.geojson"
   }
  ]
 },
 "障がい福祉施設": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "dc428934-e2bc-42a2-8f17-a3fd499d23ad",
    "name": "障がい福祉施設（GeoJSON）",
    "size": 3018,
    "url": "https://opendata.takamatsu-fact.com/disabled_welfare_facility/data.geojson"
   }
  ]
 },
 "老人福祉センターなど": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "name",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "9553fa6f-28cd-4c58-a613-b0cd268bc5c4",
    "name": "老人福祉センターなど（GeoJSON）",
    "size": 1501,
    "url": "https://opendata.takamatsu-fact.com/elderly_welfare_center/data.geojson"
   }
  ]
 },
 "高等学校など": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "f76cf85b-94ce-433e-bcde-998d91c3fa3d",
    "name": "高等学校など（GeoJSON）",
    "size": 5048,
    "url": "https://opendata.takamatsu-fact.com/high_school/data.geojson"
   }
  ]
 },
 "学校給食調理場": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "0d23d40b-08d5-4f65-aac2-66b982092e11",
    "name": "学校給食調理場（GeoJSON）",
    "size": 1977,
    "url": "https://opendata.takamatsu-fact.com/school_lunch_kitchen/data.geojson"
   }
  ]
 },
 "指定緊急避難場所・指定避難所": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "name",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "de202c18-0ef6-4073-a9d0-cb9cf46043c7",
    "name": "指定緊急避難場所・指定避難所（GeoJSON）",
    "size": 104231,
    "url": "https://opendata.takamatsu-fact.com/evacuation_space/data.geojson"
   }
  ]
 },
 "食肉センターなど": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "da3d6ed4-be35-4ebe-ad88-9b612d2479ac",
    "name": "食肉センターなど（GeoJSON）",
    "size": 605,
    "url": "https://opendata.takamatsu-fact.com/meat_center/data.geojson"
   }
  ]
 },
 "公衆無線LANアクセスポイント": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "479d8d7a-8de9-41e3-812d-752bcca7d351",
    "name": "公衆無線LANアクセスポイント（GeoJSON）",
    "size": 1484,
    "url": "https://opendata.takamatsu-fact.com/public_wireless_lan/data.geojson"
   }
  ]
 },
 "ふれあいセンター": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#008837",
  "resources": [
   {
    "id": "dce8a0b4-b2cd-47c2-90c9-c3cbc1e962b9",
    "name": "ふれあいセンター（GeoJSON）",
    "size": 1048,
    "url": "https://opendata.takamatsu-fact.com/contact_center/data.geojson"
   }
  ]
 },
 "市場": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "d97af7d0-12a6-4573-b7f9-38b707ad1d80",
    "name": "市場（GeoJSON）",
    "size": 476,
    "url": "https://opendata.takamatsu-fact.com/market/data.geojson"
   }
  ]
 },
 "総合センター": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "b7a39296-d7f9-48e1-a417-abe3b992386d",
    "name": "総合センター（GeoJSON）",
    "size": 3558,
    "url": "https://opendata.takamatsu-fact.com/general_center/data.geojson"
   }
  ]
 },
 "地域交流館": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "6b99e33d-d091-4097-9428-a7c7b5570488",
    "name": "地域交流館（GeoJSON）",
    "size": 3651,
    "url": "https://opendata.takamatsu-fact.com/regional_exchange_center/data.geojson"
   }
  ]
 },
 "墓地": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "86c94de8-f7d4-449a-9068-27f75ac4659c",
    "name": "墓地（GeoJSON）",
    "size": 7339,
    "url": "https://opendata.takamatsu-fact.com/cemetery/data.geojson"
   }
  ]
 },
 "企業主導型保育施設一覧": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "dbc672d1-62ff-442e-b902-9fc976963d36",
    "name": "企業主導型保育施設一覧（GeoJSON）",
    "size": 20016,
    "url": "https://opendata.takamatsu-fact.com/company_led_childcare_facilities_list/data.geojson"
   }
  ]
 },
 "コミュニティセンター": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "a862d276-2176-4c89-bc07-69340daca1e7",
    "name": "コミュニティセンター（GeoJSON）",
    "size": 14543,
    "url": "https://opendata.takamatsu-fact.com/community_center/data.geojson"
   }
  ]
 },
 "認可外保育施設一覧": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "name",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "5e0d14e8-a9c5-4860-995e-ed7016ed3af1",
    "name": "認可外保育施設一覧（GeoJSON）",
    "size": 22887,
    "url": "https://opendata.takamatsu-fact.com/unapproved_childcare_facilities/data.geojson"
   }
  ]
 },
 "斎場": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "b3d3dd8d-55f0-4565-891f-5f9fa6c07adc",
    "name": "斎場（GeoJSON）",
    "size": 1907,
    "url": "https://opendata.takamatsu-fact.com/funeral/data.geojson"
   }
  ]
 },
 "指定収集袋取扱店一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "name",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "3ba4c721-4695-4d1a-ab80-704807335d90",
    "name": "指定収集袋取扱店一覧（GeoJSON）",
    "size": 122854,
    "url": "https://opendata.takamatsu-fact.com/list_of_designated_collection_bag_dealers/data.geojson"
   }
  ]
 }
};
