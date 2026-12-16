/* 名護市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 名護市オープンデータマップ データセット設定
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
    "id": "92aedf78-e9f7-4529-8a87-5869151c351a",
    "name": "塗分け用ポリゴンデータ",
    "size": 1450270,
    "url": "https://data.bodik.jp/ja/dataset/5a1e6ec5-4426-49c5-957a-4fdf310a034a/resource/92aedf78-e9f7-4529-8a87-5869151c351a/download/472093okinawanago.geojson"
   }
  ]
 }
};
