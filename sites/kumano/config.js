/* 熊野市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 熊野市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "5c290723-f174-485e-ae62-65e1343b2df5",
    "name": "塗分け用ポリゴンデータ",
    "size": 1376922,
    "url": "https://data.bodik.jp/dataset/244efb1a-3d16-417a-9022-293dfdd02f2d/resource/5c290723-f174-485e-ae62-65e1343b2df5/download/242128miekumano.geojson"
   }
  ]
 }
};
