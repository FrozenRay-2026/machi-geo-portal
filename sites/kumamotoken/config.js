/* 熊本県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 熊本県オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIで形式分布を実測。GeoJSONは無く、地図形式2データセットを登録（DBF属性も実測）。
   label: ポップアップ見出しに使う属性（配列の場合は最初に値があるもの）
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   resources[].format: カタログ上の形式（GeoJSON / SHAPE / SHP等。地図形式判定に使う）
   url: カタログ上の実URL。 */
window.DATASET_CONFIG = {
 "県有林団地界、県有林小班界": {
  "kind": "facility",
  "group": "自然・環境",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "8ffbed7a-4c64-42ee-b261-c40069ac7437",
    "name": "294_県有林小班界R07_POLYGON.shp",
    "format": "QGIS",
    "size": 4562400,
    "url": "https://data.bodik.jp/ja/dataset/1b17b638-15ea-445e-bfa7-9ffcdca8e598/resource/8ffbed7a-4c64-42ee-b261-c40069ac7437/download/294_r07_polygon.shp"
   }
  ]
 },
 "津波浸水想定区域図": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "2c65db2c-67ae-479a-8264-5b33ba886a0f",
    "name": "188_03　津波浸水想定区域図",
    "format": "SHAPE",
    "size": 18933624,
    "url": "https://data.bodik.jp/dataset/384b3021-a86b-4595-b65c-4a6aeccd5d1d/resource/2c65db2c-67ae-479a-8264-5b33ba886a0f/download/204_03_.zip"
   }
  ]
 },
 "洪水浸水想定区域図": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": [
   {
    "id": "58c71dfb-835d-4b3d-88b0-4e8fe48033d0",
    "name": "181_02 洪水浸水想定区域図 02_（H29～R2）（水位周知河川）01 筑後川～10千滝川",
    "format": "SHAPE",
    "size": 471374011,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/58c71dfb-835d-4b3d-88b0-4e8fe48033d0/download/196_02-02_h29r201-10.zip"
   },
   {
    "id": "bb9be717-0cb7-4d22-9854-895d7becc0fd",
    "name": "181_02 洪水浸水想定区域図 02_（H29～R2）（水位周知河川）11 万江川～20和仁川",
    "format": "SHAPE",
    "size": 318312143,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/bb9be717-0cb7-4d22-9854-895d7becc0fd/download/196_02-02_h29r211-20.zip"
   },
   {
    "id": "5d5d7007-66d8-4951-9f7a-8d2793d839cf",
    "name": "181_02 洪水浸水想定区域図 02_（H29～R2）（水位周知河川）21 岩野川～30二見川",
    "format": "SHAPE",
    "size": 368007060,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/5d5d7007-66d8-4951-9f7a-8d2793d839cf/download/196_02-02_h29r221-30.zip"
   },
   {
    "id": "adb4afdc-7228-4038-91d7-c0c827709277",
    "name": "181__02 洪水浸水想定区域図 02_（H29～R2）（水位周知河川）31 佐敷川～40砂川",
    "format": "SHAPE",
    "size": 233805460,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/adb4afdc-7228-4038-91d7-c0c827709277/download/196_02-02_h29r231-40.zip"
   },
   {
    "id": "d632c069-00d2-45a2-aef2-1220b38ffa78",
    "name": "181_02 洪水浸水想定区域図 02_（H29～R2）（水位周知河川）41 大鞘川～50五丁川",
    "format": "SHAPE",
    "size": 217775680,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/d632c069-00d2-45a2-aef2-1220b38ffa78/download/196_02-02_h29r241-50.zip"
   },
   {
    "id": "b599c5b1-ab8c-426d-8123-198ce4460040",
    "name": "181_02 洪水浸水想定区域図 02_（H29～R2）（水位周知河川）51 境川～60町山口川",
    "format": "SHAPE",
    "size": 232100303,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/b599c5b1-ab8c-426d-8123-198ce4460040/download/196_02-02_h29r251-60.zip"
   },
   {
    "id": "e87b90be-3587-437f-a27b-97f3305e4261",
    "name": "181_02 洪水浸水想定区域図 02_（H29～R2）（水位周知河川）61 下津深江川～67 上津深江川",
    "format": "SHAPE",
    "size": 207088917,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/e87b90be-3587-437f-a27b-97f3305e4261/download/196_02-02_h29r261-67-.zip"
   },
   {
    "id": "6a165585-c219-432e-a54e-ead73d2e7b48",
    "name": "181_02 洪水浸水想定区域図 02_（H29～R2）（水位周知河川）白川のGISデータ、球磨川のGISデータ",
    "format": "SHAPE",
    "size": 200734659,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/6a165585-c219-432e-a54e-ead73d2e7b48/download/196_02-02_h29r2gisgis.zip"
   },
   {
    "id": "a3ee66d7-c4a8-41c3-8d2e-40c218e51745",
    "name": "181_02 洪水浸水想定区域図 02_（H29～R2）（水位周知河川）緑川のGISデータ、菊池川のGISデータ",
    "format": "SHAPE",
    "size": 387303842,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/a3ee66d7-c4a8-41c3-8d2e-40c218e51745/download/196_02-02_h29r2gisgis.zip"
   },
   {
    "id": "ee2a0e07-62b9-46bf-82e2-7ae5b879d253",
    "name": "181_02 洪水浸水想定区域図 03 L2（R3～）1 筑後川水系筑後川～163 大野川水系大蘇川",
    "format": "SHAPE",
    "size": 402711435,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/ee2a0e07-62b9-46bf-82e2-7ae5b879d253/download/196_02-03-l2r31-163-.zip"
   },
   {
    "id": "d1844554-e717-4060-bb92-6ff0c404ab0c",
    "name": "181_02 洪水浸水想定区域図 03 L2（R3～）164 白川水系白川～378 岩下川水系岩下川",
    "format": "SHAPE",
    "size": 507389727,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/d1844554-e717-4060-bb92-6ff0c404ab0c/download/196_02-03-l2r3164-378-.zip"
   },
   {
    "id": "d8ea2602-47d7-4de0-a193-7f624a1d99db",
    "name": "181_02 洪水浸水想定区域図 04 緑川ダム下流分～05 竜門ダム下流分",
    "format": "SHAPE",
    "size": 51886828,
    "url": "https://data.bodik.jp/ja/dataset/243d697b-c32b-4642-a379-3b5bf82d5f79/resource/d8ea2602-47d7-4de0-a193-7f624a1d99db/download/196_02-04-05-.zip"
   }
  ]
 },
 "高潮浸水想定区域図": {
  "kind": "none",
  "label": null,
  "category": null,
  "resources": [
   {
    "id": "4bfb569d-e7a2-4d82-9166-6f48f295e87f",
    "name": "169_L2浸水継続時間",
    "format": "SHAPE",
    "size": 42651371,
    "url": "https://data.bodik.jp/dataset/3f5abb91-25df-466e-b3bb-5049b04a9ef9/resource/4bfb569d-e7a2-4d82-9166-6f48f295e87f/download/182_l2.zip"
   },
   {
    "id": "92b127ec-bef7-4c9e-aa81-fa319884b010",
    "name": "169_L2浸水想定区域（shpデータ）その１",
    "format": "SHAPE",
    "size": 246517542,
    "url": "https://data.bodik.jp/dataset/3f5abb91-25df-466e-b3bb-5049b04a9ef9/resource/92b127ec-bef7-4c9e-aa81-fa319884b010/download/182_l2shp.zip"
   },
   {
    "id": "e7ec834f-aa26-40d0-9ea7-f49ebce19a34",
    "name": "169_L2浸水想定区域（shpデータ）その２",
    "format": "SHAPE",
    "size": 206012960,
    "url": "https://data.bodik.jp/dataset/3f5abb91-25df-466e-b3bb-5049b04a9ef9/resource/e7ec834f-aa26-40d0-9ea7-f49ebce19a34/download/182_l2shp.zip"
   }
  ]
 }
};
