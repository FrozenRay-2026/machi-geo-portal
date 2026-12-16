/* 伊平屋村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 伊平屋村オープンデータマップ データセット設定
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
    "id": "af9cf8dc-2f0d-43b7-9876-073bc1b6a1ba",
    "name": "塗分け用ポリゴンデータ",
    "size": 35290,
    "url": "https://data.bodik.jp/dataset/402d0945-980d-4bde-bbbe-36489913257c/resource/af9cf8dc-2f0d-43b7-9876-073bc1b6a1ba/download/473596_okinawa_iheya.geojson"
   }
  ]
 }
};
