/* 島根県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 島根県オープンデータマップ データセット設定
   2026-12-17にカタログAPI（dataeye ckan_api）で実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度bbox確認済みのSHPのみ登録。 */
window.DATASET_CONFIG = {
 "【島根県】地価公示　標準価格等一覧": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": 74300,
    "name": "【島根県】令和7年地価公示（shape）",
    "format": "SHP",
    "size": 11670,
    "url": "https://shimane-opendata.jp/resource_download/74300"
   }
  ]
 },
 "【島根県】地価調査　標準価格等一覧": {
  "kind": "facility",
  "group": "まちづくり",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": 73590,
    "name": "【島根県】令和６年度地価調査（shape）",
    "format": "SHP",
    "size": 26251,
    "url": "https://shimane-opendata.jp/resource_download/73590"
   }
  ]
 }
};
