/* 桑名市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 桑名市オープンデータマップ データセット設定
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
    "id": "3bad3f67-2cfd-4327-80e6-610b1e159579",
    "name": "塗分け用ポリゴンデータ",
    "size": 420012,
    "url": "https://data.bodik.jp/dataset/dc03901e-4885-4d5f-8400-9e3090081c8a/resource/3bad3f67-2cfd-4327-80e6-610b1e159579/download/242055miekuwana.geojson"
   }
  ]
 }
};
