/* 姫島村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 姫島村オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "CSS_NAME",
  "category": "GST_NAME",
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "87cddec7-5f56-4920-ad4c-851bccbda293",
    "name": "塗分け用ポリゴンデータ",
    "size": 116216,
    "url": "https://data.bodik.jp/ja/dataset/04ce5059-f6b9-463b-9fdb-b88f8b633b1f/resource/87cddec7-5f56-4920-ad4c-851bccbda293/download/443221oitahimeshima.geojson"
   }
  ]
 }
};
