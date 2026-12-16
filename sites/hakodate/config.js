/* 函館市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 函館市オープンデータマップ データセット設定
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
    "id": "4d774fa3-0d3f-4a75-9a8d-97501a5d6b24",
    "name": "塗分け用ポリゴンデータ",
    "size": 511801,
    "url": "https://data.bodik.jp/ja/dataset/70bb6d28-863f-4fe0-8f4b-86aebab81bc8/resource/4d774fa3-0d3f-4a75-9a8d-97501a5d6b24/download/012025_hokkaido_hakodate.geojson"
   }
  ]
 }
};
