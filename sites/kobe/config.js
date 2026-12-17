/* 神戸市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 神戸市オープンデータマップ データセット設定
   2026-12-17にカタログAPIで実測（件数・形式・ライセンス）して生成。
   地図レイヤは緯度経度bbox確認済みのSHPのみ登録。 */
window.DATASET_CONFIG = {
 "災害デジタルアーカイブ　専門家(室崎さん)の記録": {
  "kind": "facility",
  "group": "観光・文化",
  "label": null,
  "category": null,
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "eff08121-c139-4c49-975f-12ef24d563c0",
    "name": "専門家(室崎さん)_映像使用画像(火災)",
    "format": "SHP",
    "size": 2754,
    "url": "https://catalog.city.kobe.lg.jp/dataset/9cd99c06-e0cd-4af0-899c-b9c0ddd23af3/resource/eff08121-c139-4c49-975f-12ef24d563c0/download/14.zip"
   },
   {
    "id": "b0249b15-82a8-4b70-b262-d1ffa4f8865c",
    "name": "専門家(室崎さん)_映像使用画像(生活再建)",
    "format": "SHP",
    "size": 19259,
    "url": "https://catalog.city.kobe.lg.jp/dataset/9cd99c06-e0cd-4af0-899c-b9c0ddd23af3/resource/b0249b15-82a8-4b70-b262-d1ffa4f8865c/download/15.zip"
   }
  ]
 }
};
