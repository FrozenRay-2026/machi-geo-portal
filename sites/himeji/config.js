/* 姫路市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later (see LICENSE) */
/* 姫路市オープンデータマップ データセット設定
   2026-12-14にカタログAPIと各GeoJSONの実測（サイズ・属性）から生成。
   label: ポップアップ見出しに使う属性（配列の場合は最初に値があるもの）
   category / resourceCategory: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（地図表示できる32件のみ。内容を見て手作業で割り当て）
   kind: "none"（地図データがない55件）は v1.5 から一覧に表示しない。
   将来戻せるよう設定データ自体は残してある。 */
window.DATASET_CONFIG = {
 "AED設置施設一覧": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "0548e01a-2536-4cf6-a465-db73bf1729a5",
    "name": "AED設置施設一覧（令和７年度時点）",
    "size": 197162,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/7f895894-3dcb-4b44-9295-2f90d65b3a8d/resource/0548e01a-2536-4cf6-a465-db73bf1729a5/download/28201aed.geojson"
   }
  ]
 },
 "ごみ分別一覧表": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "クリーニング所一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "人口動態統計": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "人口異動状況": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "介護保険事業所一覧": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "介護サービス事業所名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "62534a53-9b87-408b-aea3-1de858d1b7ce",
    "name": "介護保険事業所一覧（令和４年１０月１７日現在）",
    "size": 1238337,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/2b2ec8b7-b386-4d48-9808-82e302479b99/resource/62534a53-9b87-408b-aea3-1de858d1b7ce/download/282014careserviceopendata041017.geojson"
   }
  ]
 },
 "保健所・保健センター": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "保健所・保健センター・保健福祉サービスセンター名",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "0c9100ab-cce6-4bae-a62a-181635e856ed",
    "name": "保健所・保健センター一覧",
    "size": 7317,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/c5a023aa-d8bb-4607-a391-78966b9c038b/resource/0c9100ab-cce6-4bae-a62a-181635e856ed/download/282014hokenjo.geojson"
   }
  ]
 },
 "保育所・認定こども園": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "施設名",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "0d271fc3-dfca-4d55-ad4b-3f2ed0ac2337",
    "name": "保育所",
    "size": 25512,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/29c643a3-b867-4631-8b2d-477ef93e7b84/resource/0d271fc3-dfca-4d55-ad4b-3f2ed0ac2337/download/282014_hoikusho.geojson"
   },
   {
    "id": "d04c7f1d-0577-4a9a-8153-fd06156934d8",
    "name": "認定こども園",
    "size": 89383,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/29c643a3-b867-4631-8b2d-477ef93e7b84/resource/d04c7f1d-0577-4a9a-8153-fd06156934d8/download/282014_kodomoen.geojson"
   }
  ],
  "resourceCategory": {
   "保育所": "設置主体",
   "認定こども園": "施設形態"
  }
 },
 "児童館・児童センター": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "児童館・児童センター名",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "757ec868-32ca-4674-baaf-414e61564626",
    "name": "児童館・児童センター一覧",
    "size": 7256,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/3be09301-9400-43a5-84cd-24a0d20f2a49/resource/757ec868-32ca-4674-baaf-414e61564626/download/282014jidokan.geojson"
   }
  ]
 },
 "公共スポーツ施設": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "58fecbca-648c-4ca9-ad60-c3c94864be9b",
    "name": "スポーツ施設一覧（全体）",
    "size": 20587,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ad46394c-4f52-4e7b-86eb-0e6bb399cd50/resource/58fecbca-648c-4ca9-ad60-c3c94864be9b/download/282014_zentai.geojson"
   },
   {
    "id": "1baf605e-440a-453e-aca5-04d279440963",
    "name": "（種目別）陸上競技場",
    "size": 606,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ad46394c-4f52-4e7b-86eb-0e6bb399cd50/resource/1baf605e-440a-453e-aca5-04d279440963/download/282014_rikujo.geojson"
   },
   {
    "id": "9c5fa3df-ea44-4117-87aa-569d6f7ea8be",
    "name": "（種目別）球技場",
    "size": 639,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ad46394c-4f52-4e7b-86eb-0e6bb399cd50/resource/9c5fa3df-ea44-4117-87aa-569d6f7ea8be/download/282014_kyugi.geojson"
   },
   {
    "id": "e985bd2c-2d78-44ef-be0b-ea7f0a414647",
    "name": "（種目別）体育館・室内競技場",
    "size": 5382,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ad46394c-4f52-4e7b-86eb-0e6bb399cd50/resource/e985bd2c-2d78-44ef-be0b-ea7f0a414647/download/282014_taiikukan.geojson"
   },
   {
    "id": "e955b9fe-d3bf-4379-94f9-339da9afe7e9",
    "name": "（種目別）野球",
    "size": 8616,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ad46394c-4f52-4e7b-86eb-0e6bb399cd50/resource/e955b9fe-d3bf-4379-94f9-339da9afe7e9/download/282014_yakyu.geojson"
   },
   {
    "id": "3c80fdc3-cd43-4514-abe1-2415022abdaa",
    "name": "（種目別）テニス",
    "size": 5237,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ad46394c-4f52-4e7b-86eb-0e6bb399cd50/resource/3c80fdc3-cd43-4514-abe1-2415022abdaa/download/282014_tenisu.geojson"
   },
   {
    "id": "cdbfd68d-7a5c-43e5-b4eb-f8505a1543ae",
    "name": "（種目別）武道場",
    "size": 2298,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ad46394c-4f52-4e7b-86eb-0e6bb399cd50/resource/cdbfd68d-7a5c-43e5-b4eb-f8505a1543ae/download/282014_budojo.geojson"
   },
   {
    "id": "e65eb1a2-cb3a-4944-9b3c-6ffd2ee8d5a0",
    "name": "（種目別）プール",
    "size": 3816,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ad46394c-4f52-4e7b-86eb-0e6bb399cd50/resource/e65eb1a2-cb3a-4944-9b3c-6ffd2ee8d5a0/download/282014_pool.geojson"
   },
   {
    "id": "038429c9-0970-4358-8614-1ed4e069bc87",
    "name": "（種目別）トレーニングルーム",
    "size": 3411,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/ad46394c-4f52-4e7b-86eb-0e6bb399cd50/resource/038429c9-0970-4358-8614-1ed4e069bc87/download/282014_traing.geojson"
   }
  ]
 },
 "公営駐車場": {
  "kind": "facility",
  "group": "交通",
  "label": "駐車場",
  "category": "所管",
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "95dc4698-d7db-4d2c-a6c2-b0dd8ad9dfa5",
    "name": "公営駐車場の一覧",
    "size": 17624,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/d991ef66-a30e-4782-9837-6e5eb695b80d/resource/95dc4698-d7db-4d2c-a6c2-b0dd8ad9dfa5/download/282014_tyusyajo.geojson"
   }
  ]
 },
 "公園一覧": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "公園名",
  "category": "種別",
  "baseColor": "#008837",
  "resources": [
   {
    "id": "2db13c7e-8bbc-49c6-8c6b-cc7d77f28b74",
    "name": "公園一覧",
    "size": 149929,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/5e1db3ac-ae9a-42ff-b754-a26359897762/resource/2db13c7e-8bbc-49c6-8c6b-cc7d77f28b74/download/282014_koen.geojson"
   }
  ]
 },
 "公衆浴場一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "公設駐輪場": {
  "kind": "facility",
  "group": "交通",
  "label": "駐輪場",
  "category": "種別",
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "a65ffe86-7552-47c1-bfec-26ea9308aac1",
    "name": "公設駐輪場の一覧",
    "size": 42704,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/23e4375f-ed98-4b6b-8b17-c0be8f8bfb9a/resource/a65ffe86-7552-47c1-bfec-26ea9308aac1/download/282014tyurin.geojson"
   }
  ]
 },
 "出先機関一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "事務所名",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "5c91f8b0-77ba-40d2-a130-1689b8bc247a",
    "name": "出先機関",
    "size": 14184,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/06ff1844-20c2-42c4-84dc-518daa1b5660/resource/5c91f8b0-77ba-40d2-a130-1689b8bc247a/download/282014desaki.geojson"
   }
  ]
 },
 "助産所一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "医薬品販売業（店舗販売業）一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "図書館": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "館名",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "a106e64f-2795-412e-8d42-ad46bbbc671a",
    "name": "城内図書館・分館一覧",
    "size": 7809,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/74726583-a9bf-4666-8648-196675ed8a71/resource/a106e64f-2795-412e-8d42-ad46bbbc671a/download/282014tosyokan.geojson"
   }
  ]
 },
 "国籍別外国人人口": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "地域包括支援センター": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "名称",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "fda4792b-492c-425e-b2a4-97def126dee9",
    "name": "地域包括支援センター一覧",
    "size": 13879,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/cf630aa1-f274-4190-a84a-b799ef00bde2/resource/fda4792b-492c-425e-b2a4-97def126dee9/download/282014_tiikihoukatu.geojson"
   }
  ]
 },
 "姫路市オープンデータセット一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "姫路市シェアサイクル「姫ちゃり」サイクルステーション": {
  "kind": "facility",
  "group": "交通",
  "label": "ステーション名称",
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "a9dfbd33-27a3-41a0-9b4d-8f1d2000bec5",
    "name": "姫ちゃりサイクルステーション一覧（令和月8年10月22日日時点）",
    "size": 24051,
    "url": "https://city.himeji.gkan.jp/admin/gkan/dataset/f56d226f-eaaf-4c03-835a-35ccf8d6a12a/resource/a9dfbd33-27a3-41a0-9b4d-8f1d2000bec5/download/282015_himetyari.geojson"
   }
  ]
 },
 "姫路市下水道排水設備施工業者一覧表": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "姫路市内の学校の状況": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "姫路市内の警察署・交番": {
  "kind": "facility",
  "group": "防災・安全",
  "label": [
   "警察署名",
   "交番名"
  ],
  "category": null,
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "34e5011e-eede-4482-9c39-4970c8366b75",
    "name": "姫路市内の警察署",
    "size": 1124,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/c78df883-a2dc-40c9-bf86-22b2987efc91/resource/34e5011e-eede-4482-9c39-4970c8366b75/download/282014keisatusyo.geojson"
   },
   {
    "id": "90e99987-6b6a-4104-b5b3-66d2c43516d0",
    "name": "姫路市内の交番",
    "size": 16625,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/c78df883-a2dc-40c9-bf86-22b2987efc91/resource/90e99987-6b6a-4104-b5b3-66d2c43516d0/download/282014_koban.geojson"
   }
  ]
 },
 "姫路市基本地形図（PDF形式_レベル2500）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "姫路市基本地形図（SHAPE形式_レベル2500）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "姫路市施設のバリアフリー情報": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": "場所",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "c991c730-0a32-436b-8444-61e4653db75e",
    "name": "姫路市施設のバリアフリー情報",
    "size": 127156,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/1f97fdbb-6c3d-4758-8e2c-88b9eba64a5e/resource/c991c730-0a32-436b-8444-61e4653db75e/download/282014_barrierfree.geojson"
   }
  ]
 },
 "姫路市校区別年齢(5歳階級)別人口": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "姫路市空中写真（デジタルオルソ画像）レベル1000": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "姫路市給水装置工事業者一覧表": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "子育て支援施設（わくわく広場）": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "bc724948-f0ae-4d89-9573-70c432c09d1b",
    "name": "わくわく広場一覧",
    "size": 5584,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/fc77e1fc-4cc2-4921-9bda-305f0073085c/resource/bc724948-f0ae-4d89-9573-70c432c09d1b/download/282014kosodatesien.geojson"
   }
  ]
 },
 "家島諸島（島ごと）の人口・世帯": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "市営住宅一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "住宅名",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "7bccfeca-8656-4615-8458-898729a73333",
    "name": "市営住宅一覧",
    "size": 44012,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/cab9ad62-c883-4628-bfab-2a6d8194be35/resource/7bccfeca-8656-4615-8458-898729a73333/download/282014_siju.csv.geojson"
   }
  ]
 },
 "市民会館・市民センター": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "dbe20dad-3462-4aae-9931-c578757b5326",
    "name": "市民会館・市民センター一覧",
    "size": 10006,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/5be27c70-5d4c-4c08-9278-1e8c4e90bded/resource/dbe20dad-3462-4aae-9931-c578757b5326/download/282014siminsenta.csv.geojson"
   }
  ]
 },
 "市道認定路線": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "年少・生産年齢・老年人口の推移": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "年齢(各歳)別人口": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "年齢別死亡数（年間）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "年齢（５歳階級）別の大都市からの転入者数（年間）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "年齢（５歳階級）別の大都市への転出者数（年間）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "年齢（５歳階級）別の県内からの転入者数（年間）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "年齢（５歳階級）別の県内への転出者数（年間）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "年齢（５歳階級）別の県外からの転入者数（年間）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "年齢（５歳階級）別の県外への転出者数（年間）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "投票所": {
  "kind": "facility",
  "group": "施設・行政",
  "label": "名称",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "20e4ab54-95e9-493e-bd13-68705009534c",
    "name": "投票所",
    "size": 38476,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/923311e5-3686-4754-894b-9e81eaffcd6e/resource/20e4ab54-95e9-493e-bd13-68705009534c/download/282014_tohyojo.geojson"
   },
   {
    "id": "efc23604-1843-40c2-b795-61f30cf6d726",
    "name": "期日前投票所",
    "size": 3089,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/923311e5-3686-4754-894b-9e81eaffcd6e/resource/efc23604-1843-40c2-b795-61f30cf6d726/download/282014_kijituzen.geojson"
   }
  ]
 },
 "指定等文化財": {
  "kind": "facility",
  "group": "文化財・観光・スポーツ",
  "label": "名称",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "f9f49256-0dc4-4e79-80dc-9149c2368ca0",
    "name": "国指定等の文化財一覧",
    "size": 32367,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/21d2ed01-0e8a-444d-b695-a9ebf7f108b3/resource/f9f49256-0dc4-4e79-80dc-9149c2368ca0/download/282014_kunibunka.geojson"
   },
   {
    "id": "de3569a0-66ea-4f4e-aa34-3ef4e1fa5afd",
    "name": "県指定等の文化財一覧",
    "size": 26583,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/21d2ed01-0e8a-444d-b695-a9ebf7f108b3/resource/de3569a0-66ea-4f4e-aa34-3ef4e1fa5afd/download/282014_kenbunka.geojson"
   },
   {
    "id": "dc90e794-c1e3-4207-94e7-e500c6c5884a",
    "name": "市指定等の文化財一覧",
    "size": 53670,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/21d2ed01-0e8a-444d-b695-a9ebf7f108b3/resource/dc90e794-c1e3-4207-94e7-e500c6c5884a/download/282014_sibunka.geojson"
   }
  ],
  "resourceCategory": {
   "国指定等の文化財一覧": "区分",
   "県指定等の文化財一覧": "氏名",
   "市指定等の文化財一覧": "種類"
  }
 },
 "施術所一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "旅館業一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "校区別住民基本台帳登載人口・世帯": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "校区別出生数（年間）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "校区別年齢（各歳）別人口": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "校区別死亡数（年間）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "歯科技工所一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "毎月推計人口": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "毎月推計人口（最新）": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "毒物劇物販売業一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "消防水利": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "消防署": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "消防署・分署・出張所名",
  "category": null,
  "baseColor": "#7B3294",
  "resources": [
   {
    "id": "a0de8444-c635-43b3-b3d1-6b18b6fd0ad3",
    "name": "消防署一覧",
    "size": 6031,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/d0ef9271-c3a1-47d6-bbb1-782b71ab1097/resource/a0de8444-c635-43b3-b3d1-6b18b6fd0ad3/download/282014syobo.geojson"
   }
  ]
 },
 "理容所一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "町別住民基本台帳登載人口・世帯数": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "町別年齢(5歳階級)別人口": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "町名校区対照表": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "病院一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "美容所一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "自然動態、社会動態の推移": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "興行場一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "薬局一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "薬局製剤製造業一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "薬局製剤製造販売業一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "行政町別面積": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "衛生検査所一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "観光施設利用状況": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "診療所一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "赤ちゃんの駅": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "施設名",
  "category": "授乳スペース",
  "baseColor": "#008837",
  "resources": [
   {
    "id": "0d0f1a95-3641-452f-a504-ec5b924b1b2c",
    "name": "赤ちゃんの駅（2025年10月30日時点）",
    "size": 35536,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/f8168ea3-4f7f-4a48-881a-5d066abe24cd/resource/0d0f1a95-3641-452f-a504-ec5b924b1b2c/download/282014_babystation.geojson"
   }
  ]
 },
 "避難施設": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "名称",
  "category": null,
  "baseColor": "#A6D854",
  "resources": [
   {
    "id": "6594645f-645e-4b2d-90f6-6dad9e6724a4",
    "name": "指定避難所（2022年9月16日時点）",
    "size": 76270,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/23f9bf02-7aa6-4476-a643-90b08c1dd5b5/resource/6594645f-645e-4b2d-90f6-6dad9e6724a4/download/282201siteihinajo.geojson"
   },
   {
    "id": "ff1531c0-6e70-415f-a3b4-bcacf24453e3",
    "name": "指定緊急避難場所（緊急時の避難施設）（2022年9月16日時点）",
    "size": 99083,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/23f9bf02-7aa6-4476-a643-90b08c1dd5b5/resource/ff1531c0-6e70-415f-a3b4-bcacf24453e3/download/28201siteikinkyuhinajo.geojson"
   },
   {
    "id": "e6f1d865-c9b6-4459-903e-f218711cd2e9",
    "name": "津波避難ビル・場所（2022年9月16日時点）",
    "size": 4703,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/23f9bf02-7aa6-4476-a643-90b08c1dd5b5/resource/e6f1d865-c9b6-4459-903e-f218711cd2e9/download/28201tsunamihinanjo.geojson"
   }
  ],
  "resourceCategory": {
   "津波避難ビル・場所（2022年9月16日時点）": "種別"
  }
 },
 "防災行政無線": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "子局名",
  "category": null,
  "baseColor": "#E78AC3",
  "resources": [
   {
    "id": "3648a784-9f97-4cbc-8dcb-bdb953ddbbf9",
    "name": "防災行政無線の一覧",
    "size": 130904,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/75b9c5bd-ccab-4924-a42c-9f7712426473/resource/3648a784-9f97-4cbc-8dcb-bdb953ddbbf9/download/282014_bosaimusen.geojson"
   }
  ]
 },
 "食品営業許可施設一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "高度管理医療機器等販売業・貸与業一覧": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": []
 },
 "（市立）学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "施設名",
  "category": null,
  "baseColor": "#8DA0CB",
  "resources": [
   {
    "id": "8cb225e0-9198-43c5-80c3-4dd05b1c6142",
    "name": "小学校",
    "size": 18175,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/3a6d3644-5d55-48ec-940d-9ca124143f93/resource/8cb225e0-9198-43c5-80c3-4dd05b1c6142/download/shogakko.geojson"
   },
   {
    "id": "9a8f161d-cd59-4f8a-a3b0-dca248bd76a8",
    "name": "中学校",
    "size": 9007,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/3a6d3644-5d55-48ec-940d-9ca124143f93/resource/9a8f161d-cd59-4f8a-a3b0-dca248bd76a8/download/chugakko20230501.geojson"
   },
   {
    "id": "fde9ba73-01cb-4538-a09c-fa03f7b116bf",
    "name": "高等学校",
    "size": 952,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/3a6d3644-5d55-48ec-940d-9ca124143f93/resource/fde9ba73-01cb-4538-a09c-fa03f7b116bf/download/28201koko.geojson"
   },
   {
    "id": "39e95a2b-e27a-452d-9bfe-c9a7758b6424",
    "name": "その他学校",
    "size": 438,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/3a6d3644-5d55-48ec-940d-9ca124143f93/resource/39e95a2b-e27a-452d-9bfe-c9a7758b6424/download/28201sonotagakko.geojson"
   },
   {
    "id": "6bb25cb2-0274-4ecf-8419-327bb47e7675",
    "name": "義務教育学校",
    "size": 972,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/3a6d3644-5d55-48ec-940d-9ca124143f93/resource/6bb25cb2-0274-4ecf-8419-327bb47e7675/download/gimukyouikugakkou.geojson"
   }
  ]
 },
 "（市立）幼稚園": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "施設名",
  "category": null,
  "baseColor": "#FC8D62",
  "resources": [
   {
    "id": "a944f351-7af1-4ebd-bf5a-661b9e5e69af",
    "name": "幼稚園",
    "size": 9072,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/09ce4ef7-a1f5-4c8a-bf5c-7c510a887307/resource/a944f351-7af1-4ebd-bf5a-661b9e5e69af/download/youchien20230501.geojson"
   }
  ]
 },
 "（私立）中学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#66C2A5",
  "resources": [
   {
    "id": "45587037-c266-40ec-9eed-0105c0f93dca",
    "name": "（私立）中学校　令和５年５月１日現在",
    "size": 1707,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/8e3084d1-73ad-4dfa-8b91-3c4b7feea1bb/resource/45587037-c266-40ec-9eed-0105c0f93dca/download/282014tyugakko.geojson"
   }
  ]
 },
 "（私立）各種学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#B3B3B3",
  "resources": [
   {
    "id": "adbf9af1-fa80-4b4a-909c-53e3f55be86d",
    "name": "（私立）各種学校　令和５年５月１日現在",
    "size": 1399,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/f5a8edf1-112c-4bd4-b692-5bb4c0bb717b/resource/adbf9af1-fa80-4b4a-909c-53e3f55be86d/download/282014kakusyu.geojson"
   }
  ]
 },
 "（私立）大学": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "5f2c2490-6c32-4e24-aa46-57bd2cf56739",
    "name": "（私立）大学　令和５年５月１日現在",
    "size": 1085,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/1c1137e4-64d2-4d97-aca1-28a826be0f93/resource/5f2c2490-6c32-4e24-aa46-57bd2cf56739/download/daigaku.geojson"
   }
  ]
 },
 "（私立）専修学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "bee1046e-9aed-4ed4-915c-a3830215c4d6",
    "name": "（私立）専修学校　令和５年５月１日現在",
    "size": 6032,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/d1912e6e-c286-459f-8b97-bb1a89ac814b/resource/bee1046e-9aed-4ed4-915c-a3830215c4d6/download/282014sensyu.geojson"
   }
  ]
 },
 "（私立）幼稚園": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "63bb0f76-5bac-4891-877d-b392da75cb8b",
    "name": "（私立）幼稚園　令和５年５月１日現在",
    "size": 2326,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/8bd0f7d0-0d19-425c-8742-1e8e5e45953d/resource/63bb0f76-5bac-4891-877d-b392da75cb8b/download/282014yotien.geojson"
   }
  ]
 },
 "（私立）高等学校": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "学校名",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "550b5d19-ca16-474b-9fbe-0007d03e1097",
    "name": "（私立）高等学校　令和５年５月１日現在",
    "size": 2028,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/a2655ece-512c-42d9-89db-76671c236d1a/resource/550b5d19-ca16-474b-9fbe-0007d03e1097/download/282014kotogakko.geojson"
   }
  ]
 }
};
