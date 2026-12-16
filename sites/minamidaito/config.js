/* 南大東村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南大東村オープンデータマップ データセット設定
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
    "id": "1c6b64a7-d080-41e3-a4d1-6cedb2920edf",
    "name": "塗分け用ポリゴンデータ",
    "size": 71571,
    "url": "https://data.bodik.jp/ja/dataset/a44c767b-3606-4d02-b262-9405ff2bcfa2/resource/1c6b64a7-d080-41e3-a4d1-6cedb2920edf/download/473570_okinawa_minamidaito.geojson"
   }
  ]
 }
};
