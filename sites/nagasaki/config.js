/* 長崎県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 長崎県オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "森林計画図": {
  "kind": "facility",
  "group": "自然・環境",
  "label": "大字名",
  "category": "林種",
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "60e97eaa-dde9-4eef-9e3e-1d1aefb68742",
    "name": "201森林計画図（長崎市geojsonファイル）",
    "size": 75984008,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/60e97eaa-dde9-4eef-9e3e-1d1aefb68742/download/201_r06_polygon.geojson"
   },
   {
    "id": "32079ae8-31cd-41b9-9106-663ea72d1450",
    "name": "203森林計画図（島原市geojsonファイル）",
    "size": 5502302,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/32079ae8-31cd-41b9-9106-663ea72d1450/download/203_r06_polygon.geojson"
   },
   {
    "id": "a1929d0b-8d57-4ef3-9427-c68653d3f5b8",
    "name": "205森林計画図（大村市geojsonファイル）",
    "size": 11058158,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/a1929d0b-8d57-4ef3-9427-c68653d3f5b8/download/205_r06_polygon.geojson"
   },
   {
    "id": "fee00d82-969b-4ba7-89ac-1a7134ce291a",
    "name": "207森林計画図（平戸市geojsonファイル）",
    "size": 49127490,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/fee00d82-969b-4ba7-89ac-1a7134ce291a/download/207_r06_polygon.geojson"
   },
   {
    "id": "8fe99c46-55ed-4963-a153-d96319126abc",
    "name": "208森林計画図（松浦市geojsonファイル）",
    "size": 28914498,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/8fe99c46-55ed-4963-a153-d96319126abc/download/208_r06_polygon.geojson"
   },
   {
    "id": "4c0d4033-8100-44dc-b10c-d9595e0e6234",
    "name": "210森林計画図（壱岐市geojsonファイル）",
    "size": 51725630,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/4c0d4033-8100-44dc-b10c-d9595e0e6234/download/210_r06_polygon.geojson"
   },
   {
    "id": "2e287029-dea4-41d4-b057-9ddcef4607d5",
    "name": "211森林計画図（五島市geojsonファイル）",
    "size": 74893641,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/2e287029-dea4-41d4-b057-9ddcef4607d5/download/211_r06_polygon.geojson"
   },
   {
    "id": "a8865d52-69ea-4892-a342-f8bb122fddcd",
    "name": "212森林計画図（西海市geojsonファイル）",
    "size": 52848500,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/a8865d52-69ea-4892-a342-f8bb122fddcd/download/212_r06_polygon.geojson"
   },
   {
    "id": "864dbf53-45b6-4ec8-a305-a38eb4cd286a",
    "name": "213森林計画図（雲仙市geojsonファイル）",
    "size": 32802900,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/864dbf53-45b6-4ec8-a305-a38eb4cd286a/download/213_r06_polygon.geojson"
   },
   {
    "id": "4a0a8992-c8ab-4e04-b8ca-540c6308e96f",
    "name": "214森林計画図（南島原市geojsonファイル）",
    "size": 30057484,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/4a0a8992-c8ab-4e04-b8ca-540c6308e96f/download/214_r06_polygon.geojson"
   },
   {
    "id": "32bea32c-adf2-4dd1-9a69-5254a13ecfb0",
    "name": "307森林計画図（長与町geojsonファイル）",
    "size": 3929129,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/32bea32c-adf2-4dd1-9a69-5254a13ecfb0/download/307_r06_polygon.geojson"
   },
   {
    "id": "e6784721-9879-4e17-9b5a-6625e63c6c7c",
    "name": "308_森林計画図（時津町geojsonファイル）",
    "size": 4788378,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/e6784721-9879-4e17-9b5a-6625e63c6c7c/download/308_r06_polygon.geojson"
   },
   {
    "id": "45758d1c-e046-42b9-8daa-02db8c26880c",
    "name": "321森林計画図（東彼杵町geojsonファイル）",
    "size": 16598048,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/45758d1c-e046-42b9-8daa-02db8c26880c/download/321_r06_polygon.geojson"
   },
   {
    "id": "af3294fd-9ad0-454d-abb7-952f437c062e",
    "name": "322森林計画図（川棚町geojsonファイル）",
    "size": 11167881,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/af3294fd-9ad0-454d-abb7-952f437c062e/download/322_r06_polygon.geojson"
   },
   {
    "id": "2080dc58-3eb5-428d-a0d9-aa5aedd6f0eb",
    "name": "323森林計画図（波佐見町geojsonファイル）",
    "size": 17897416,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/2080dc58-3eb5-428d-a0d9-aa5aedd6f0eb/download/323_r06_polygon.geojson"
   },
   {
    "id": "84af8179-60c6-4f22-a44d-dcfd9a1a6a47",
    "name": "383森林計画図（小値賀町geojsonファイル）",
    "size": 4828182,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/84af8179-60c6-4f22-a44d-dcfd9a1a6a47/download/383_r06_polygon.geojson"
   },
   {
    "id": "418665dc-3032-447b-9b5b-aaf644ae0626",
    "name": "391森林計画図（佐々町geojsonファイル）",
    "size": 9108494,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/418665dc-3032-447b-9b5b-aaf644ae0626/download/391_r06_polygon.geojson"
   },
   {
    "id": "48947e9c-7e14-4512-a260-cd13f401fb72",
    "name": "411森林計画図（新上五島町geojsonファイル）",
    "size": 58645377,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/48947e9c-7e14-4512-a260-cd13f401fb72/download/411_r06_polygon.geojson"
   },
   {
    "id": "391a6a7c-fa59-4142-833d-d5b82b71823b",
    "name": "204森林計画図（諫早市geojsonファイル）",
    "size": 50060790,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/391a6a7c-fa59-4142-833d-d5b82b71823b/download/204_r06isahaya_.geojson"
   },
   {
    "id": "af9131ae-51af-4c2e-b47d-d988e38b46f3",
    "name": "202_01森林計画図（佐世保市geojsonファイル）佐世保市範囲",
    "size": 54367006,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/af9131ae-51af-4c2e-b47d-d988e38b46f3/download/202_01r06.geojson"
   },
   {
    "id": "8bc4cd53-e8a0-47d1-8147-4e8947c7e8d0",
    "name": "202_02森林計画図（佐世保市geojsonファイル）宇久町・江迎町・鹿町・小佐々町・吉井町・世知原町",
    "size": 40811705,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/8bc4cd53-e8a0-47d1-8147-4e8947c7e8d0/download/202_02r06.geojson"
   },
   {
    "id": "3453fca9-1a05-48f8-808f-64cf36b357c3",
    "name": "209_01森林計画図（対馬市geojsonファイル）豊玉町・厳原町・美津島町",
    "size": 48228715,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/3453fca9-1a05-48f8-808f-64cf36b357c3/download/209_01r06.geojson"
   },
   {
    "id": "bc567d7f-957f-43d2-92d2-5ef3eee23bd2",
    "name": "209_02森林計画図（対馬市geojsonファイル）上対馬町・上県町・峰町",
    "size": 59941455,
    "url": "https://data.bodik.jp/dataset/ed19e048-3635-4fec-957d-2414f069edfb/resource/bc567d7f-957f-43d2-92d2-5ef3eee23bd2/download/209_02r06.geojson"
   }
  ],
  "popupHide": [
   "ID"
  ]
 },
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "CSS_NAME",
  "category": "GST_NAME",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "6e8a06e3-3bcd-4fa9-9acb-743ee14d51d1",
    "name": "ポリゴン（市町村別）",
    "size": 32348074,
    "url": "https://data.bodik.jp/dataset/c579c416-4cf6-493b-aa5b-1697d009ffec/resource/6e8a06e3-3bcd-4fa9-9acb-743ee14d51d1/download/420000nagasaki.geojson"
   }
  ]
 }
};
