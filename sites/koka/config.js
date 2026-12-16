/* 甲賀市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 甲賀市オープンデータマップ データセット設定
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
    "id": "9a9354bf-006b-40df-b465-16af9bafe58e",
    "name": "塗分け用ポリゴンデータ",
    "size": 597632,
    "url": "https://data.bodik.jp/ja/dataset/420ae883-10ae-49f7-90c6-869faa7a6c14/resource/9a9354bf-006b-40df-b465-16af9bafe58e/download/252093_shiga_koka.geojson"
   }
  ]
 }
};
