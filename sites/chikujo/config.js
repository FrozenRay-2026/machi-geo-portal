/* 築上町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 築上町オープンデータマップ データセット設定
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
    "id": "d054282c-1f60-4e50-b849-a3dc3a4ac827",
    "name": "塗分け用ポリゴンデータ",
    "size": 463515,
    "url": "https://data.bodik.jp/ja/dataset/ca84c5ff-a3af-4116-a863-6e87a15d320f/resource/d054282c-1f60-4e50-b849-a3dc3a4ac827/download/406473fukuokachikujo.geojson"
   }
  ]
 }
};
