/* 菊池市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 菊池市オープンデータマップ データセット設定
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
    "id": "7bf34b5d-ce43-4055-8b63-965b4ac20e1b",
    "name": "塗分け用ポリゴンデータ",
    "size": 1437143,
    "url": "https://data.bodik.jp/dataset/40e4f192-5822-4e19-b113-d295c7904bde/resource/7bf34b5d-ce43-4055-8b63-965b4ac20e1b/download/432105_kumamoto_kikuchi.geojson"
   }
  ]
 }
};
