/* 徳之島町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 徳之島町オープンデータマップ データセット設定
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
    "id": "36951f1a-c60f-4ec6-b090-264b2f18e363",
    "name": "塗分け用ポリゴンデータ",
    "size": 856125,
    "url": "https://data.bodik.jp/dataset/921102da-869d-4fa4-b5bd-f6d55159e399/resource/36951f1a-c60f-4ec6-b090-264b2f18e363/download/465305_kagoshima_tokunoshima.geojson"
   }
  ]
 }
};
