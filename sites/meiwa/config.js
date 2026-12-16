/* 明和町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 明和町オープンデータマップ データセット設定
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
    "id": "464c10b1-e02d-424f-8952-1819c6611f25",
    "name": "塗分け用ポリゴンデータ",
    "size": 137451,
    "url": "https://data.bodik.jp/dataset/2f33cdd5-77cc-4d40-86d1-44785f3a8b49/resource/464c10b1-e02d-424f-8952-1819c6611f25/download/244422_mie_meiwa.geojson"
   }
  ]
 }
};
