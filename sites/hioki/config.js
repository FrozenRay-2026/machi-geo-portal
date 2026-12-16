/* 日置市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 日置市オープンデータマップ データセット設定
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
    "id": "9b409b4e-2ff7-4954-bb48-341768bdc144",
    "name": "塗分け用ポリゴンデータ",
    "size": 730821,
    "url": "https://data.bodik.jp/ja/dataset/d3cc91a0-3e92-4ce5-bdce-19bd97ace119/resource/9b409b4e-2ff7-4954-bb48-341768bdc144/download/462161_kagoshima_hioki.geojson"
   }
  ]
 }
};
