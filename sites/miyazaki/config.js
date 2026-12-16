/* 宮崎県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宮崎県オープンデータマップ データセット設定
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
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "6a3a2a51-0102-4a22-935d-4487a4c46e6f",
    "name": "塗分け用ポリゴンデータ",
    "size": 4239948,
    "url": "https://data.bodik.jp/ja/dataset/3193ce60-4849-49ce-bb32-f0d7c5499df2/resource/6a3a2a51-0102-4a22-935d-4487a4c46e6f/download/450006miyazaki.geojson"
   }
  ]
 }
};
