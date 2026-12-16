/* 長野県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 長野県オープンデータマップ データセット設定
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
    "id": "5d1a022d-d1e8-4dee-a07b-a6eb38934d16",
    "name": "塗分け用ポリゴンデータ",
    "size": 406096,
    "url": "https://data.bodik.jp/dataset/a9023ebe-d797-4355-b7cc-9610c33f3731/resource/5d1a022d-d1e8-4dee-a07b-a6eb38934d16/download/200000_nagano.geojson"
   }
  ]
 }
};
