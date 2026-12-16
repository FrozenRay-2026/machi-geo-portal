/* 養父市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 養父市オープンデータマップ データセット設定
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
    "id": "102be30e-7044-4b3d-ae5e-11bc41e96650",
    "name": "塗分け用ポリゴンデータ",
    "size": 404236,
    "url": "https://data.bodik.jp/dataset/2c0e3627-0f64-4af8-ac54-962db9b1481a/resource/102be30e-7044-4b3d-ae5e-11bc41e96650/download/282227_hyogo_yabu.geojson"
   }
  ]
 }
};
