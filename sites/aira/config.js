/* 姶良市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 姶良市オープンデータマップ データセット設定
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
    "id": "1e59f154-e65f-460b-96c7-1e8de32f490e",
    "name": "塗分け用ポリゴンデータ",
    "size": 778874,
    "url": "https://data.bodik.jp/dataset/db275ea8-5784-4eda-aebe-18929df86d86/resource/1e59f154-e65f-460b-96c7-1e8de32f490e/download/462250kagoshimaaira.geojson"
   }
  ]
 }
};
