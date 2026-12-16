/* 海南市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 海南市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット_海南市": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "e14a591c-9188-4a74-aa83-cadb5748e195",
    "name": "塗分け用ポリゴンデータ",
    "size": 238497,
    "url": "https://data.bodik.jp/ja/dataset/73317d4d-ec41-45d5-855e-8303ee5fdfad/resource/e14a591c-9188-4a74-aa83-cadb5748e195/download/302023_wakayama_kainan.geojson"
   }
  ]
 }
};
