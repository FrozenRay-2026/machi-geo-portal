/* 西原町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 西原町オープンデータマップ データセット設定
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
    "id": "f0676d00-8529-4866-818a-4a189d6b5b81",
    "name": "塗分け用ポリゴンデータ",
    "size": 212247,
    "url": "https://data.bodik.jp/dataset/6678890d-bd11-4b21-bc06-d13021b0a07b/resource/f0676d00-8529-4866-818a-4a189d6b5b81/download/473294_okinawa_nishihara.geojson"
   }
  ]
 }
};
