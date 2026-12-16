/* 川越市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 川越市オープンデータマップ データセット設定
   2026-12-17にカタログAPI（dataeye ckan_api）で実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度bbox確認済みのSHPのみ登録。 */
window.DATASET_CONFIG = {
 "【川越市】AED設置箇所一覧": {
  "kind": "facility",
  "group": "防災・安全",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": 84,
    "name": "【川越市】AED設置場所（Shapeファイル）令和3年3月31日現在",
    "format": "SHP",
    "size": 28602,
    "url": "https://opendata.pref.saitama.lg.jp/resource_download/84"
   }
  ]
 }
};
