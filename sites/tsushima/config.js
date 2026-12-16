/* 対馬市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 対馬市オープンデータマップ データセット設定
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
    "id": "970523ee-3683-473b-9639-5c9e9aeac5c0",
    "name": "塗分け用ポリゴンデータ",
    "size": 1869690,
    "url": "https://data.bodik.jp/dataset/2073216e-cc1f-4572-8853-5028676448d5/resource/970523ee-3683-473b-9639-5c9e9aeac5c0/download/422096_nagasaki_tsushima.geojson"
   }
  ]
 }
};
