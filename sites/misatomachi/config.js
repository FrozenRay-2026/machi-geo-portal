/* 美郷町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 美郷町オープンデータマップ データセット設定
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
    "id": "29fca509-3768-4e84-8da7-2f70dd7d8457",
    "name": "塗分け用ポリゴンデータ",
    "size": 372752,
    "url": "https://data.bodik.jp/ja/dataset/93da4478-1431-433b-b83c-0b6ea9d4fa03/resource/29fca509-3768-4e84-8da7-2f70dd7d8457/download/454311miyazakimisato.geojson"
   }
  ]
 }
};
