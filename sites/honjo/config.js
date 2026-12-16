/* 本庄市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 本庄市オープンデータマップ データセット設定
   2026-12-17にカタログAPI（dataeye ckan_api）で実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度bbox確認済みのSHPのみ登録。 */
window.DATASET_CONFIG = {
 "【本庄市】デマンド型バス「本庄地域」路線の停留所": {
  "kind": "facility",
  "group": "交通",
  "label": null,
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": 1694,
    "name": "デマンド型バス「本庄地域」路線の停留所",
    "format": "SHP",
    "size": 12247,
    "url": "https://opendata.pref.saitama.lg.jp/resource_download/1694"
   }
  ]
 },
 "【本庄市】デマンド型バス「児玉地域」路線の停留所": {
  "kind": "facility",
  "group": "交通",
  "label": null,
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": 1692,
    "name": "デマンド型バス「児玉地域」路線の停留所のデータ",
    "format": "SHP",
    "size": 7926,
    "url": "https://opendata.pref.saitama.lg.jp/resource_download/1692"
   }
  ]
 },
 "【本庄市】デマンド型バス「本庄・児玉地域共通」路線の停留所": {
  "kind": "facility",
  "group": "交通",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": 1689,
    "name": "デマンド型バス「本庄・児玉地域共通」路線の停留所のデータ",
    "format": "SHP",
    "size": 948,
    "url": "https://opendata.pref.saitama.lg.jp/resource_download/1689"
   }
  ]
 },
 "【本庄市】介護サービス事業所一覧": {
  "kind": "facility",
  "group": "健康・福祉",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": 1656,
    "name": "【本庄市】介護サービス事業所一覧",
    "format": "SHP",
    "size": 17751,
    "url": "https://opendata.pref.saitama.lg.jp/resource_download/1656"
   }
  ]
 },
 "【本庄市】公共施設情報": {
  "kind": "facility",
  "group": "施設・行政",
  "label": null,
  "category": null,
  "baseColor": "#CC79A7",
  "resources": [
   {
    "id": 1665,
    "name": "【本庄市】公共施設情報",
    "format": "SHP",
    "size": 7264,
    "url": "https://opendata.pref.saitama.lg.jp/resource_download/1665"
   }
  ]
 },
 "【本庄市】公衆トイレ一覧": {
  "kind": "facility",
  "group": "施設・行政",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": 5533,
    "name": "【本庄市】公衆トイレ一覧",
    "format": "SHP",
    "size": 5725,
    "url": "https://opendata.pref.saitama.lg.jp/resource_download/5533"
   }
  ]
 }
};
