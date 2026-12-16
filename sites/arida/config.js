/* 有田市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 有田市オープンデータマップ データセット設定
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
    "id": "d52e7c7d-e725-447f-b370-b806e0f54d1a",
    "name": "塗分け用ポリゴンデータ",
    "size": 87320,
    "url": "https://data.bodik.jp/ja/dataset/2070ad4e-6e22-4ca2-9076-8b4f82bebb81/resource/d52e7c7d-e725-447f-b370-b806e0f54d1a/download/302040_wakayama_arida.geojson"
   }
  ]
 }
};
