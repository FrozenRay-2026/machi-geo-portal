/* 栃木県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 栃木県オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "GST_NAME",
  "category": "GST_NAME",
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "c2621789-f8d0-4c47-808a-8192eb229f46",
    "name": "塗分け用ポリゴンデータ",
    "size": 183692,
    "url": "https://data.bodik.jp/dataset/e8ab4f52-f44c-4b94-a765-ade30443d75e/resource/c2621789-f8d0-4c47-808a-8192eb229f46/download/090000_tochigi.geojson"
   }
  ]
 }
};
