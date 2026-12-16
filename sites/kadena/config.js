/* 嘉手納町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 嘉手納町オープンデータマップ データセット設定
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
    "id": "8fe25b1d-5625-4913-bd6c-4194c05bd0f5",
    "name": "塗分け用ポリゴンデータ",
    "size": 108662,
    "url": "https://data.bodik.jp/dataset/a14c5dcd-5483-4470-8a74-8dadf86ac8ef/resource/8fe25b1d-5625-4913-bd6c-4194c05bd0f5/download/473251_okinawa_kadena.geojson"
   }
  ]
 }
};
