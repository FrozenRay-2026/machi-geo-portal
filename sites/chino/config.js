/* 茅野市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 茅野市オープンデータマップ データセット設定
   2026-12-15にBODIKカタログAPI（organization:202142）と各GeoJSONの
   実測（サイズ・件数・属性）から生成。対象はGeoJSON保有17件全件
   （防災ガイドマップ16件＋オープンデータマップ用データセット1件）。
   各データセットともGeoJSONリソースは1つだけ。
   洪水浸水想定区域は深さ区分ごとに色を変えた（浅い→濃い）。
   雨水出水浸水想定区域は rank で色分け・絞り込みできる。
   土砂災害の kasyoName と避難場所の name/add は元データ自体が文字化けして
   いるが、真鶴町版と同じく文字化けしたまま表示する（伊藤さん判断 2026-12-16）。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "防災ガイドマップ（洪水浸水想定区域（0.5ｍ未満））": {
  "kind": "facility",
  "group": "洪水・浸水",
  "label": null,
  "category": null,
  "baseColor": "#BFE3F0",
  "resources": [
   {
    "id": "7e05175f-8250-4a53-a603-ec7e8e00acb0",
    "name": "洪水浸水想定区域（0.5ｍ未満）",
    "size": 3371978,
    "url": "https://data.bodik.jp/ja/dataset/09047bcd-9e35-412b-8921-58f809a4d591/resource/7e05175f-8250-4a53-a603-ec7e8e00acb0/download/0.5.geojson"
   }
  ]
 },
 "防災ガイドマップ（洪水浸水想定区域（0.5～3.0ｍ））": {
  "kind": "facility",
  "group": "洪水・浸水",
  "label": null,
  "category": null,
  "baseColor": "#7FB8E6",
  "resources": [
   {
    "id": "7f4694b8-e2f9-43c1-8ea0-5f8fde6d9058",
    "name": "洪水浸水想定区域（0.5～3.0ｍ）",
    "size": 4330281,
    "url": "https://data.bodik.jp/ja/dataset/5f448e0b-2bdb-48ff-8d77-671b18d5b8f9/resource/7f4694b8-e2f9-43c1-8ea0-5f8fde6d9058/download/0.53.0.geojson"
   }
  ]
 },
 "防災ガイドマップ（洪水浸水想定区域（3.0～5.0ｍ））": {
  "kind": "facility",
  "group": "洪水・浸水",
  "label": null,
  "category": null,
  "baseColor": "#4A90D9",
  "resources": [
   {
    "id": "0a86cb3f-f83f-42c9-86b1-3958d6d9e587",
    "name": "洪水浸水想定区域（3.0～5.0ｍ）",
    "size": 2371143,
    "url": "https://data.bodik.jp/ja/dataset/4945ffcb-7a26-45ba-a40f-62af2adbf3b3/resource/0a86cb3f-f83f-42c9-86b1-3958d6d9e587/download/3.05.0.geojson"
   }
  ]
 },
 "防災ガイドマップ（洪水浸水想定区域（5.0～10.0ｍ））": {
  "kind": "facility",
  "group": "洪水・浸水",
  "label": null,
  "category": null,
  "baseColor": "#2B5EA7",
  "resources": [
   {
    "id": "c2c2dcf6-4ab9-47b2-bd2b-ae9ec903b0d7",
    "name": "洪水浸水想定区域（5.0～10.0ｍ）",
    "size": 956378,
    "url": "https://data.bodik.jp/ja/dataset/c3764e54-b315-40c1-abd8-7bbe479a81f1/resource/c2c2dcf6-4ab9-47b2-bd2b-ae9ec903b0d7/download/5.010.0.geojson"
   }
  ]
 },
 "防災ガイドマップ（洪水浸水想定区域（10.0～20.0ｍ））": {
  "kind": "facility",
  "group": "洪水・浸水",
  "label": null,
  "category": null,
  "baseColor": "#5B3A8E",
  "resources": [
   {
    "id": "3c9ef694-875d-4968-a22a-f36a92a96594",
    "name": "洪水浸水想定区域（10.0～20.0ｍ）",
    "size": 25533,
    "url": "https://data.bodik.jp/ja/dataset/13bb7a4a-ac67-4a73-b904-f2ab72643123/resource/3c9ef694-875d-4968-a22a-f36a92a96594/download/10.020.0.geojson"
   }
  ]
 },
 "防災ガイドマップ（洪水浸水想定区域（20.0ｍ以上））": {
  "kind": "facility",
  "group": "洪水・浸水",
  "label": null,
  "category": null,
  "baseColor": "#7B1FA2",
  "resources": [
   {
    "id": "15f388e3-7c30-41a4-82ed-47fcdac82af0",
    "name": "洪水浸水想定区域（20.0ｍ以上）",
    "size": 1251,
    "url": "https://data.bodik.jp/ja/dataset/a9eb2307-1ffe-4e4d-9bf5-2a23355bff5e/resource/15f388e3-7c30-41a4-82ed-47fcdac82af0/download/20.0.geojson"
   }
  ]
 },
 "防災ガイドマップ（雨水出水浸水想定区域）": {
  "kind": "facility",
  "group": "洪水・浸水",
  "label": null,
  "category": "rank",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "908748cb-1547-4132-863e-97cee560adb5",
    "name": "雨水出水浸水想定区域",
    "size": 21463776,
    "url": "https://data.bodik.jp/dataset/65f005eb-096e-456e-b6b9-7ea25cf15a81/resource/908748cb-1547-4132-863e-97cee560adb5/download/usuisyussuisoutei.geojson"
   }
  ]
 },
 "防災ガイドマップ（氾濫流）": {
  "kind": "facility",
  "group": "洪水・浸水",
  "label": null,
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "21edc565-4aa1-472f-9448-f99606a7337c",
    "name": "氾濫流",
    "size": 61248,
    "url": "https://data.bodik.jp/ja/dataset/cee691cc-5831-4349-b6cb-b23d607cb9e7/resource/21edc565-4aa1-472f-9448-f99606a7337c/download/.geojson"
   }
  ]
 },
 "防災ガイドマップ（河岸侵食）": {
  "kind": "facility",
  "group": "洪水・浸水",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "f8824096-e839-43b3-b356-0dec17ef2e46",
    "name": "河岸侵食",
    "size": 56334,
    "url": "https://data.bodik.jp/ja/dataset/21f50d18-3fe9-45b1-88d5-c9292e3be085/resource/f8824096-e839-43b3-b356-0dec17ef2e46/download/.geojson"
   }
  ]
 },
 "防災ガイドマップ（土砂災害警戒区域（急傾斜地））": {
  "kind": "facility",
  "group": "土砂災害",
  "label": "kasyoNo",
  "category": null,
  "baseColor": "#F0C040",
  "resources": [
   {
    "id": "2f308b1b-fc6b-428e-9625-eac28174d5bd",
    "name": "土砂災害警戒区域（急傾斜地）",
    "size": 882029,
    "url": "https://data.bodik.jp/dataset/8cabd129-0a17-4f96-93b2-6f760672b7f1/resource/2f308b1b-fc6b-428e-9625-eac28174d5bd/download/.geojson"
   }
  ]
 },
 "防災ガイドマップ（土砂災害特別警戒区域（急傾斜地））": {
  "kind": "facility",
  "group": "土砂災害",
  "label": "kasyoNo",
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "677025a4-a591-4789-aabd-b33fd78a6b59",
    "name": "土砂災害特別警戒区域（急傾斜地）",
    "size": 724029,
    "url": "https://data.bodik.jp/dataset/bde0ae84-4dbc-46b9-9a95-736aaef8185c/resource/677025a4-a591-4789-aabd-b33fd78a6b59/download/.geojson"
   }
  ]
 },
 "防災ガイドマップ（土砂災害警戒区域（土石流））": {
  "kind": "facility",
  "group": "土砂災害",
  "label": "kasyoNo",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "ca49c528-2222-4bf2-b505-c365336c66ba",
    "name": "土砂災害警戒区域（土石流）",
    "size": 861101,
    "url": "https://data.bodik.jp/ja/dataset/1fcaae9e-6011-4531-9d53-4b7db313ffab/resource/ca49c528-2222-4bf2-b505-c365336c66ba/download/.geojson"
   }
  ]
 },
 "防災ガイドマップ（土砂災害特別警戒区域（土石流））": {
  "kind": "facility",
  "group": "土砂災害",
  "label": "kasyoNo",
  "category": null,
  "baseColor": "#C1272D",
  "resources": [
   {
    "id": "0c25bfdc-d6e3-4f8d-a032-a60c6e3ca793",
    "name": "土砂災害特別警戒区域（土石流）",
    "size": 356706,
    "url": "https://data.bodik.jp/ja/dataset/9d54b2c0-34a9-4e75-94be-ef06b9f78f52/resource/0c25bfdc-d6e3-4f8d-a032-a60c6e3ca793/download/.geojson"
   }
  ]
 },
 "防災ガイドマップ（土砂災害警戒区域（地すべり））": {
  "kind": "facility",
  "group": "土砂災害",
  "label": "kasyoNo",
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": "f0235558-4f1e-4f58-86d2-d54fd24388e9",
    "name": "土砂災害警戒区域（地すべり）",
    "size": 26938,
    "url": "https://data.bodik.jp/ja/dataset/5171fa8c-8071-49d7-83fc-21b38c28c907/resource/f0235558-4f1e-4f58-86d2-d54fd24388e9/download/.geojson"
   }
  ]
 },
 "防災ガイドマップ（糸魚川‐静岡構造線断層帯（南側）液状化危険度分布）": {
  "kind": "facility",
  "group": "地震・液状化",
  "label": null,
  "category": null,
  "baseColor": "#A65628",
  "resources": [
   {
    "id": "1c531d30-cc44-4b9c-94ba-a021604a78b7",
    "name": "糸魚川‐静岡構造線断層帯（南側）液状化危険度分布",
    "size": 185286,
    "url": "https://data.bodik.jp/ja/dataset/898ba344-8bdb-4bbf-a191-3138994a5a9d/resource/1c531d30-cc44-4b9c-94ba-a021604a78b7/download/.geojson"
   }
  ]
 },
 "防災ガイドマップ（避難場所）": {
  "kind": "facility",
  "group": "避難場所",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "0cccf249-92da-4988-860b-6c2e75b393d0",
    "name": "避難場所",
    "size": 7717,
    "url": "https://data.bodik.jp/dataset/fe6fc84b-945d-437c-8c1f-9fc55ae36ed0/resource/0cccf249-92da-4988-860b-6c2e75b393d0/download/.geojson"
   }
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "行政区域",
  "label": "MOJI",
  "category": null,
  "baseColor": "#969696",
  "resources": [
   {
    "id": "e68371fe-9870-492f-bb2a-2c62e35215d1",
    "name": "塗分け用ポリゴンデータ",
    "size": 291628,
    "url": "https://data.bodik.jp/ja/dataset/5dabacb9-f462-4b6a-aead-8bf086995e0c/resource/e68371fe-9870-492f-bb2a-2c62e35215d1/download/202142_nagano_chino.geojson"
   }
  ]
 }
};
