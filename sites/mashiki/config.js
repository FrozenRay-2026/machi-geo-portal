/* 益城町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 益城町オープンデータマップ データセット設定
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
    "id": "83b2470e-cc6a-4c86-bfb0-df0ad8368d71",
    "name": "塗分け用ポリゴンデータ",
    "size": 308860,
    "url": "https://data.bodik.jp/ja/dataset/66c62057-201b-428c-bbb8-95f74b9cfd62/resource/83b2470e-cc6a-4c86-bfb0-df0ad8368d71/download/434434_kumamoto_mashiki.geojson"
   }
  ]
 }
};
