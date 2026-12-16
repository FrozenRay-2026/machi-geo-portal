/* 小竹町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 小竹町オープンデータマップ データセット設定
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
    "id": "90fec6b7-5aa2-48f2-b14f-eb97afacc2b0",
    "name": "塗分け用ポリゴンデータ",
    "size": 171085,
    "url": "https://data.bodik.jp/ja/dataset/c3746b83-af59-4060-a672-a75862c9b582/resource/90fec6b7-5aa2-48f2-b14f-eb97afacc2b0/download/404012_fukuoka_kotake.geojson"
   }
  ]
 }
};
