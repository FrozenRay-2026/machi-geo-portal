/* 須恵町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 須恵町オープンデータマップ データセット設定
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
    "id": "c611387f-a068-4614-b237-13849ed9e078",
    "name": "塗分け用ポリゴンデータ",
    "size": 115805,
    "url": "https://data.bodik.jp/dataset/6815e6fa-c11f-48b7-93b6-bcfd9aa2d7b7/resource/c611387f-a068-4614-b237-13849ed9e078/download/403440fukuokasue.geojson"
   }
  ]
 }
};
