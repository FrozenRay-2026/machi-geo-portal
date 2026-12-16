/* 恩納村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 恩納村オープンデータマップ データセット設定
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
    "id": "fedafb55-9b6c-4d06-badd-c669e0104ac0",
    "name": "塗分け用ポリゴンデータ",
    "size": 485768,
    "url": "https://data.bodik.jp/dataset/a718149b-289e-4af1-9c5d-e4843056d4de/resource/fedafb55-9b6c-4d06-badd-c669e0104ac0/download/473111_okinawa_onna.geojson"
   }
  ]
 }
};
