/* 雲仙市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 雲仙市オープンデータマップ データセット設定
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
    "id": "df319ec4-c054-434c-9d47-e73fb5b11893",
    "name": "塗分け用ポリゴンデータ",
    "size": 1502166,
    "url": "https://data.bodik.jp/dataset/374df2c4-2547-4a5d-a308-1df4a647ff7f/resource/df319ec4-c054-434c-9d47-e73fb5b11893/download/422134_nagasaki_unzen.geojson"
   }
  ]
 }
};
