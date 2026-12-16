/* 小値賀町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 小値賀町オープンデータマップ データセット設定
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
    "id": "408d7f0d-30c7-4f5e-bdc5-432731c1023a",
    "name": "塗分け用ポリゴンデータ",
    "size": 2083087,
    "url": "https://data.bodik.jp/ja/dataset/6a409d05-6152-4ab0-8532-1a08e5caf9fd/resource/408d7f0d-30c7-4f5e-bdc5-432731c1023a/download/423831nagasakiojika.geojson"
   }
  ]
 }
};
