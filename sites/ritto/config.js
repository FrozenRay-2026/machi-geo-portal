/* 栗東市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 栗東市オープンデータマップ データセット設定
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
    "id": "0ac05475-2feb-4f91-88b4-aecf37c5b09a",
    "name": "塗分け用ポリゴンデータ",
    "size": 107419,
    "url": "https://data.bodik.jp/dataset/97185b17-0513-4656-a248-0761eefa1807/resource/0ac05475-2feb-4f91-88b4-aecf37c5b09a/download/252085_shiga_ritto.geojson"
   }
  ]
 }
};
