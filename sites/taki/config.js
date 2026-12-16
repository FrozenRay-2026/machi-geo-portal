/* 多気町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 多気町オープンデータマップ データセット設定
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
    "id": "782c38e9-6b76-4ebb-9f81-97fd42b06f55",
    "name": "塗分け用ポリゴンデータ",
    "size": 119993,
    "url": "https://data.bodik.jp/dataset/9a0c1086-43d4-42bd-86c8-92311018a222/resource/782c38e9-6b76-4ebb-9f81-97fd42b06f55/download/244414_mie_taki.geojson"
   }
  ]
 }
};
