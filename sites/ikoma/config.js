/* 生駒市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 生駒市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "生駒健康ウォーキングマップ24": {
  "kind": "facility",
  "group": "観光・文化",
  "label": [
   "コース名",
   "コース名１",
   "ウォーキン"
  ],
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": "125cba01-aa13-4523-9f3a-6b2fb896049d",
    "name": "01　くろんど池周辺を巡るコース_geojson",
    "size": 5663,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/125cba01-aa13-4523-9f3a-6b2fb896049d/download/01.geojson"
   },
   {
    "id": "14881bb8-a6e6-4457-a402-0a6ed015fcc7",
    "name": "02　高山茶筌に親しみを感じるコース_geojson",
    "size": 4805,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/14881bb8-a6e6-4457-a402-0a6ed015fcc7/download/02.geojson"
   },
   {
    "id": "e038e4b4-641f-4fa8-8b38-183fc74133f5",
    "name": "03　高山サイエンス・高山の片道コース_geojson",
    "size": 6536,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/e038e4b4-641f-4fa8-8b38-183fc74133f5/download/03.geojson"
   },
   {
    "id": "8ef471cc-a65b-474e-bc79-3e0f00a3142b",
    "name": "04　鹿ノ台・鹿畑を巡るコース_geojson",
    "size": 4016,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/8ef471cc-a65b-474e-bc79-3e0f00a3142b/download/04.geojson"
   },
   {
    "id": "263c828b-8d6b-4b36-af1a-bc59fdf0522d",
    "name": "05　鹿ノ台東を巡るコース_geojson",
    "size": 4871,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/263c828b-8d6b-4b36-af1a-bc59fdf0522d/download/05.geojson"
   },
   {
    "id": "93b74a10-75eb-4418-af4f-00529fbcc17b",
    "name": "06　白庭台・イモ山公園散策コース_geojson",
    "size": 9135,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/93b74a10-75eb-4418-af4f-00529fbcc17b/download/06.geojson"
   },
   {
    "id": "87f05db6-ecf7-455a-81ee-6e51054d2a83",
    "name": "07　真弓・上町を巡るコース_geojson",
    "size": 6332,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/87f05db6-ecf7-455a-81ee-6e51054d2a83/download/07.geojson"
   },
   {
    "id": "372189d1-b5c6-4c23-be0b-75e1d99aa11c",
    "name": "08　あすか野の緑道散策コース_geojson",
    "size": 5650,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/372189d1-b5c6-4c23-be0b-75e1d99aa11c/download/08.geojson"
   },
   {
    "id": "44e5512d-05b3-494b-99dc-4df7c14c0dab",
    "name": "09　南田原の里道を楽しむコース_geojson",
    "size": 5638,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/44e5512d-05b3-494b-99dc-4df7c14c0dab/download/09.geojson"
   },
   {
    "id": "c0e27795-49aa-4691-bc43-390978f8a545",
    "name": "10　喜里が丘を巡るコース_geojson",
    "size": 7220,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/c0e27795-49aa-4691-bc43-390978f8a545/download/10.geojson"
   },
   {
    "id": "ed5f09f0-1be1-4d9e-9cf2-b012f327db8c",
    "name": "11　小明・生駒台を巡るコース_geojson",
    "size": 3746,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/ed5f09f0-1be1-4d9e-9cf2-b012f327db8c/download/11.geojson"
   },
   {
    "id": "c61a0f5c-98d2-463e-9fad-6da427bf57cd",
    "name": "12　宝山寺駅～山麓公園の片道コース_geojson",
    "size": 14960,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/c61a0f5c-98d2-463e-9fad-6da427bf57cd/download/12.geojson"
   },
   {
    "id": "7f9f20eb-8677-40c5-92d4-f3f388aeb16d",
    "name": "13　俵口～生駒山裾を辿るコース_geojson",
    "size": 6017,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/7f9f20eb-8677-40c5-92d4-f3f388aeb16d/download/13.geojson"
   },
   {
    "id": "88b71bbb-abe6-416a-b116-e78080e75143",
    "name": "14　桜ヶ丘～辻町を歩く片道コース_geojson",
    "size": 6398,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/88b71bbb-abe6-416a-b116-e78080e75143/download/14.geojson"
   },
   {
    "id": "f5d2546b-1384-4788-9ff1-03baac9bf941",
    "name": "15　辻町・小明を楽しむコース_geojson",
    "size": 12521,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/f5d2546b-1384-4788-9ff1-03baac9bf941/download/15.geojson"
   },
   {
    "id": "ec6f9ff4-7992-4029-b0b3-8c0fa1117615",
    "name": "16　宝山寺を訪ねるコース_geojson",
    "size": 6656,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/ec6f9ff4-7992-4029-b0b3-8c0fa1117615/download/16.geojson"
   },
   {
    "id": "233ff9a6-f201-4b30-b4bd-191bd5670452",
    "name": "17　生駒駅南側を快適に歩くコース_geojson",
    "size": 4292,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/233ff9a6-f201-4b30-b4bd-191bd5670452/download/17.geojson"
   },
   {
    "id": "bb860eb7-c440-4b66-9003-0056f8c02789",
    "name": "18　菜畑・緑ヶ丘を巡るコース_geojson",
    "size": 5879,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/bb860eb7-c440-4b66-9003-0056f8c02789/download/18.geojson"
   },
   {
    "id": "e305cbe5-c842-4332-b687-54f877f7cb0f",
    "name": "19　往馬大社を訪ねるコース_geojson",
    "size": 4982,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/e305cbe5-c842-4332-b687-54f877f7cb0f/download/19.geojson"
   },
   {
    "id": "612ff6c4-4c1d-4da9-8c61-5b127b890855",
    "name": "20　さつき台の街並みを歩くコース_geojson",
    "size": 2129,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/612ff6c4-4c1d-4da9-8c61-5b127b890855/download/20.geojson"
   },
   {
    "id": "0338f6cc-47db-405f-9493-d9e46e5f45e4",
    "name": "21　有里町・青山台を巡るコース_geojson",
    "size": 3341,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/0338f6cc-47db-405f-9493-d9e46e5f45e4/download/21.geojson"
   },
   {
    "id": "5caf6c18-6fad-4828-8426-8dd77ea7c2ad",
    "name": "22　南生駒～むかいやま公園を巡るコース_geojson",
    "size": 9025,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/5caf6c18-6fad-4828-8426-8dd77ea7c2ad/download/22.geojson"
   },
   {
    "id": "6dd28a5c-01b7-4658-8b12-cd59df3097be",
    "name": "23　萩の台・小平尾を歩くコース_geojson",
    "size": 7661,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/6dd28a5c-01b7-4658-8b12-cd59df3097be/download/23.geojson"
   },
   {
    "id": "7c7e9276-121b-43ed-9ded-cf30717ec73b",
    "name": "24　南生駒～歓喜乃湯　足湯癒しコース_geojson",
    "size": 6911,
    "url": "https://data.bodik.jp/ja/dataset/292e5dfb-4e33-4fa8-be00-dbcd0e06e0a0/resource/7c7e9276-121b-43ed-9ded-cf30717ec73b/download/24.geojson"
   }
  ]
 }
};
