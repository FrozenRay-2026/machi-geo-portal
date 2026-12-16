/* 御坊市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 御坊市オープンデータマップ データセット設定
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
    "id": "7e974c9d-1cb3-415c-8cef-a7d6e198968d",
    "name": "塗分け用ポリゴンデータ",
    "size": 72253,
    "url": "https://data.bodik.jp/dataset/af4b65f1-08ef-4493-914a-556a6f26759a/resource/7e974c9d-1cb3-415c-8cef-a7d6e198968d/download/302058_wakayama_gobo.geojson"
   }
  ]
 }
};
