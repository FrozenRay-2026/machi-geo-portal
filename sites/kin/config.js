/* 金武町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 金武町オープンデータマップ データセット設定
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
    "id": "31ebb21d-e149-4ce4-812f-4c47a2d10349",
    "name": "塗分け用ポリゴンデータ",
    "size": 237164,
    "url": "https://data.bodik.jp/dataset/06e83375-5466-427b-8d33-f5089d66d7f9/resource/31ebb21d-e149-4ce4-812f-4c47a2d10349/download/473146_okinawa_kintown.geojson"
   }
  ]
 }
};
