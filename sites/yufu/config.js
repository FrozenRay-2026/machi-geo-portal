/* 由布市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 由布市オープンデータマップ データセット設定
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
    "id": "e1ea6cd5-db7a-40d6-a843-d422fa157847",
    "name": "塗分け用ポリゴンデータ",
    "size": 954781,
    "url": "https://data.bodik.jp/dataset/ce331b11-0242-4a29-9b2a-0b2718773884/resource/e1ea6cd5-db7a-40d6-a843-d422fa157847/download/442135oitayufu.geojson"
   }
  ]
 }
};
