/* うるま市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* うるま市オープンデータマップ データセット設定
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
    "id": "7648495a-9d26-4e70-af11-c33abf00332a",
    "name": "塗分け用ポリゴンデータ",
    "size": 1495226,
    "url": "https://data.bodik.jp/ja/dataset/c70f3b8d-24d2-490a-a212-5576fd8d91d8/resource/7648495a-9d26-4e70-af11-c33abf00332a/download/472131_okinawa_uruma.geojson"
   }
  ]
 }
};
