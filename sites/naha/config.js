/* 那覇市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 那覇市オープンデータマップ データセット設定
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
    "id": "5a099dc4-cd3b-4436-8394-de8e2f1b1616",
    "name": "塗分け用ポリゴンデータ",
    "size": 876801,
    "url": "https://data.bodik.jp/dataset/aa1d2b3a-7b00-4990-a151-cb33fbb84f42/resource/5a099dc4-cd3b-4436-8394-de8e2f1b1616/download/472018_okinawa_naha.geojson"
   }
  ]
 }
};
