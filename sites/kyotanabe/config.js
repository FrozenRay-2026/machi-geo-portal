/* 京田辺市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 京田辺市オープンデータマップ データセット設定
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
    "id": "92c81b5c-dbe6-4d7b-8bb3-6cd96922c03a",
    "name": "塗分け用ポリゴンデータ",
    "size": 123336,
    "url": "https://data.bodik.jp/ja/dataset/fbb6647a-d8c1-4218-a2ea-8b442f528a48/resource/92c81b5c-dbe6-4d7b-8bb3-6cd96922c03a/download/262111_kyoto_kyotanabe.geojson"
   }
  ]
 }
};
