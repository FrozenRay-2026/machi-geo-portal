/* 小国町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 小国町オープンデータマップ データセット設定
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
    "id": "0e7fb9e3-f886-4c3e-bb44-1b13a1952f2f",
    "name": "塗分け用ポリゴンデータ",
    "size": 158598,
    "url": "https://data.bodik.jp/dataset/c117af54-7827-4ed9-96b4-dde1421cb7a4/resource/0e7fb9e3-f886-4c3e-bb44-1b13a1952f2f/download/434248_kumamoto_oguni.geojson"
   }
  ]
 }
};
