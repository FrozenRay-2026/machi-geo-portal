/* 玉東町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 玉東町オープンデータマップ データセット設定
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
    "id": "7bf808d7-3424-4317-a8a1-a5b922f351c7",
    "name": "塗分け用ポリゴンデータ",
    "size": 159740,
    "url": "https://data.bodik.jp/ja/dataset/0334e8bc-fc6c-463f-97da-cf9ca14c7c28/resource/7bf808d7-3424-4317-a8a1-a5b922f351c7/download/433641_kumamoto_gyokuto.geojson"
   }
  ]
 }
};
