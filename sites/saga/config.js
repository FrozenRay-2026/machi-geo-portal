/* 佐賀県オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 佐賀県オープンデータマップ データセット設定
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
    "id": "c49004cf-1bc3-47d3-a738-beb6d88b55b9",
    "name": "ポリゴン（市町村別）",
    "size": 4570928,
    "url": "https://data.bodik.jp/ja/dataset/a00b7652-3045-477a-b438-5e387aa2b956/resource/c49004cf-1bc3-47d3-a738-beb6d88b55b9/download/410004saga.geojson"
   }
  ]
 }
};
