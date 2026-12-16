/* 橋本市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 橋本市オープンデータマップ データセット設定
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
    "id": "27591dbe-ee6a-4d5b-947c-ea3e811ed888",
    "name": "塗分け用ポリゴンデータ",
    "size": 390948,
    "url": "https://data.bodik.jp/ja/dataset/d815695f-7ce2-4518-a90f-1906004f9b53/resource/27591dbe-ee6a-4d5b-947c-ea3e811ed888/download/302031_wakayama_hashimoto.geojson"
   }
  ]
 }
};
