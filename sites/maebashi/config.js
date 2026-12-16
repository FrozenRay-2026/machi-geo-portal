/* 前橋市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 前橋市オープンデータマップ データセット設定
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
    "id": "210558bb-5c9a-4815-a657-07d37f040e9a",
    "name": "塗分け用ポリゴンデータ",
    "size": 638827,
    "url": "https://data.bodik.jp/dataset/8e1be520-9d2d-463b-9013-30b75663e949/resource/210558bb-5c9a-4815-a657-07d37f040e9a/download/102016_gunma_maebashi.geojson"
   }
  ]
 }
};
