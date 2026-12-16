/* 砥部町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 砥部町オープンデータマップ データセット設定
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
    "id": "ad8fe9cc-67e1-4637-b9e7-b0ec320a3e56",
    "name": "塗分け用ポリゴンデータ",
    "size": 132562,
    "url": "https://data.bodik.jp/ja/dataset/dfd65537-2e31-45c4-9087-409d57af5328/resource/ad8fe9cc-67e1-4637-b9e7-b0ec320a3e56/download/384020_ehime_tobe.geojson"
   }
  ]
 }
};
