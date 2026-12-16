/* 兵庫県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 兵庫県オープンデータマップ データセット設定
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
    "id": "f8fb50ce-4533-4b49-a95a-f92bebd5ccc2",
    "name": "塗分け用ポリゴンデータ",
    "size": 313092,
    "url": "https://data.bodik.jp/dataset/1b285896-52fc-412d-a11e-6d5197920505/resource/f8fb50ce-4533-4b49-a95a-f92bebd5ccc2/download/280003_hyogo.geojson"
   }
  ]
 }
};
