/* 市川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 市川市オープンデータマップ データセット設定
   2026-12-17にカタログAPI（dataeye ckan_api）で実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度bbox確認済みのSHPのみ登録。 */
window.DATASET_CONFIG = {
 "【市川市】揺れ": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": 54000,
    "name": "【市川市】揺れ",
    "format": "SHP",
    "size": 33797,
    "url": "https://opendata.pref.chiba.lg.jp/resource_download/54000"
   }
  ]
 },
 "【市川市】液状化危険度": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": 53991,
    "name": "【市川市】液状化危険度",
    "format": "SHP",
    "size": 526641,
    "url": "https://opendata.pref.chiba.lg.jp/resource_download/53991"
   }
  ]
 },
 "【市川市】道路被害": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": 53998,
    "name": "【市川市】道路被害",
    "format": "SHP",
    "size": 263060,
    "url": "https://opendata.pref.chiba.lg.jp/resource_download/53998"
   }
  ]
 }
};
