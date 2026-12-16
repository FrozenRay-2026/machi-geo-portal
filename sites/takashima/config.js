/* 高島市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 高島市オープンデータマップ データセット設定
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
    "id": "d244b0a5-af9f-4f08-8cb8-16622263576f",
    "name": "塗分け用ポリゴンデータ",
    "size": 419236,
    "url": "https://data.bodik.jp/dataset/7f3ae56c-c629-45d2-90ab-fcde13fa7354/resource/d244b0a5-af9f-4f08-8cb8-16622263576f/download/252123_shiga_takashima.geojson"
   }
  ]
 }
};
