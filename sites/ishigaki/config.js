/* 石垣市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 石垣市オープンデータマップ データセット設定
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
    "id": "3b145bf6-64e4-4fae-9909-6144a5412e5a",
    "name": "塗分け用ポリゴンデータ",
    "size": 2021194,
    "url": "https://data.bodik.jp/dataset/a331ae9e-1bb2-427a-a357-40a3414367bf/resource/3b145bf6-64e4-4fae-9909-6144a5412e5a/download/472077_okinawa_ishigaki.geojson"
   }
  ]
 }
};
