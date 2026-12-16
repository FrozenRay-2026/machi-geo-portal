/* 山都町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 山都町オープンデータマップ データセット設定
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
    "id": "b766cdfa-e1f9-4326-a0a3-7e37a57822e6",
    "name": "塗分け用ポリゴンデータ",
    "size": 1089790,
    "url": "https://data.bodik.jp/dataset/9bfda808-5001-49a8-bb52-d0cd2a7684f5/resource/b766cdfa-e1f9-4326-a0a3-7e37a57822e6/download/434477_kumamoto_yamato.geojson"
   }
  ]
 }
};
