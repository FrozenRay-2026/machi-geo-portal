/* 堺市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 堺市オープンデータマップ データセット設定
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
    "id": "ffd232fe-46f2-4938-8357-581d232e38dc",
    "name": "塗分け用ポリゴンデータ",
    "size": 805889,
    "url": "https://data.bodik.jp/dataset/85acdd24-25a6-4b65-903d-d5790f3a6b4c/resource/ffd232fe-46f2-4938-8357-581d232e38dc/download/271403_osaka_sakai.geojson"
   }
  ]
 }
};
