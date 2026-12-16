/* 多賀町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 多賀町オープンデータマップ データセット設定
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
    "id": "7d5ca4a4-5b4a-41fa-be87-fcb18fdc90d9",
    "name": "塗分け用ポリゴンデータ",
    "size": 108358,
    "url": "https://data.bodik.jp/dataset/8b7b3ce8-75f0-48a2-ac33-bf71b3ebefbe/resource/7d5ca4a4-5b4a-41fa-be87-fcb18fdc90d9/download/254436_shiga_taga.geojson"
   }
  ]
 }
};
