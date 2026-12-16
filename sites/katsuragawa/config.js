/* 桂川町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 桂川町オープンデータマップ データセット設定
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
    "id": "ed8f3376-dc81-4d7c-a32a-4996d591a1f2",
    "name": "塗分け用ポリゴンデータ",
    "size": 233622,
    "url": "https://data.bodik.jp/ja/dataset/dc8741d0-34c7-4aff-990e-2ebc16aa433a/resource/ed8f3376-dc81-4d7c-a32a-4996d591a1f2/download/404217_fukuoka_keisen.geojson"
   }
  ]
 }
};
