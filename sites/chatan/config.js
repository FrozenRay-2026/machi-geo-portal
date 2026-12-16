/* 北谷町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 北谷町オープンデータマップ データセット設定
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
    "id": "9f69969e-29b2-4114-93ff-115d418032ae",
    "name": "塗分け用ポリゴンデータ",
    "size": 196877,
    "url": "https://data.bodik.jp/ja/dataset/bda432b6-eb2f-405a-a052-bf38b94e4c1b/resource/9f69969e-29b2-4114-93ff-115d418032ae/download/473260_okinawa_chatan.geojson"
   }
  ]
 }
};
