/* 大任町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大任町オープンデータマップ データセット設定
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
    "id": "932f50b0-badb-4327-9cd7-78e81ceab49b",
    "name": "塗分け用ポリゴンデータ",
    "size": 179160,
    "url": "https://data.bodik.jp/ja/dataset/9ae3818c-a6ab-4c9e-9825-a8c359326d09/resource/932f50b0-badb-4327-9cd7-78e81ceab49b/download/406082_fukuoka_ototown.geojson"
   }
  ]
 }
};
