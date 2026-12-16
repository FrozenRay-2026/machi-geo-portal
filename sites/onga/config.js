/* 遠賀町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 遠賀町オープンデータマップ データセット設定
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
    "id": "d2913229-0463-4970-875f-9d976e00442e",
    "name": "塗分け用ポリゴンデータ",
    "size": 169329,
    "url": "https://data.bodik.jp/dataset/dc2564d0-39b5-43f8-a07e-66c5fec00d7b/resource/d2913229-0463-4970-875f-9d976e00442e/download/403849fukuokaonga.geojson"
   }
  ]
 }
};
