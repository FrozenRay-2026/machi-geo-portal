/* 壱岐市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 壱岐市オープンデータマップ データセット設定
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
    "id": "a7d9c117-ad09-4fca-8e78-13f88926c0fb",
    "name": "塗分け用ポリゴンデータ",
    "size": 3756095,
    "url": "https://data.bodik.jp/dataset/d6d6790d-5cac-451d-80da-0783ed69c76e/resource/a7d9c117-ad09-4fca-8e78-13f88926c0fb/download/422100_nagasaki_iki.geojson"
   }
  ]
 }
};
