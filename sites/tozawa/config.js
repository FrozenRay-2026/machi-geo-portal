/* 戸沢村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 戸沢村オープンデータマップ データセット設定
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
    "id": "6d6f6dce-f950-47f0-a9fb-452ce785ed2a",
    "name": "塗分け用ポリゴンデータ",
    "size": 195270,
    "url": "https://data.bodik.jp/ja/dataset/019721c5-c4a8-4440-8b42-85328be2e6be/resource/6d6f6dce-f950-47f0-a9fb-452ce785ed2a/download/063673_yamagata_tozawa.geojson"
   }
  ]
 }
};
