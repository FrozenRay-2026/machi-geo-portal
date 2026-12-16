/* 津奈木町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 津奈木町オープンデータマップ データセット設定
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
    "id": "0027f45c-6e73-4969-8906-4d230bb17975",
    "name": "塗分け用ポリゴンデータ",
    "size": 446632,
    "url": "https://data.bodik.jp/dataset/7f94f0e9-7210-40c0-8e0b-7ead3132b5f3/resource/0027f45c-6e73-4969-8906-4d230bb17975/download/434841_kumamoto_tsunagi.geojson"
   }
  ]
 }
};
