/* 時津町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 時津町オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット（時津町）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "6ea685a2-46f1-484f-bb0d-567c0eb0b67c",
    "name": "塗分け用ポリゴンデータ（時津町）",
    "size": 331891,
    "url": "https://data.bodik.jp/dataset/491f2c33-38e6-4269-af20-ace8e9dcd4e8/resource/6ea685a2-46f1-484f-bb0d-567c0eb0b67c/download/423084nagasakitogitsu.geojson"
   }
  ]
 }
};
