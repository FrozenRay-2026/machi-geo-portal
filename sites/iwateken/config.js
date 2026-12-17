/* 岩手県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 岩手県オープンデータマップ データセット設定
   2026-12-17にカタログAPI（dataeye ckan_api）で実測（件数・形式・ライセンス）して生成。
   地図レイヤは平面直角10系.prj確認済みのSHPのみ登録（表示時に緯度経度へ変換）。 */
window.DATASET_CONFIG = {
 "岩手県_イヌワシの重要な生息地等_2025-05-30": {
  "kind": "facility",
  "group": "自然・環境",
  "label": null,
  "category": null,
  "baseColor": "#009E73",
  "resources": [
   {
    "id": 1489,
    "name": "岩手県_イヌワシの重要な生息地及び生息地(Shapefile) _2025-05-30",
    "format": "SHP",
    "size": 632955,
    "url": "https://iwate.dataeye.jp/resource_download/1489"
   }
  ]
 }
};
