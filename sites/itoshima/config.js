/* 糸島市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 糸島市オープンデータマップ データセット設定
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
    "id": "d5796d44-cd2a-450f-a61b-74257cf499b2",
    "name": "塗分け用ポリゴンデータ",
    "size": 2011705,
    "url": "https://data.bodik.jp/dataset/71de8d32-502b-4587-b25f-874a074689de/resource/d5796d44-cd2a-450f-a61b-74257cf499b2/download/402303fukuokaitoshima.geojson"
   }
  ]
 }
};
