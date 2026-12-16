/* 鞍手町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 鞍手町オープンデータマップ データセット設定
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
    "id": "f3410c3b-376d-4b01-b271-82ec0ceab41c",
    "name": "塗分け用ポリゴンデータ",
    "size": 159758,
    "url": "https://data.bodik.jp/ja/dataset/7619c96d-3d31-4dbc-98d0-0569d0a43141/resource/f3410c3b-376d-4b01-b271-82ec0ceab41c/download/404021fukuokakurate.geojson"
   }
  ]
 }
};
