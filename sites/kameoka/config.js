/* 亀岡市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 亀岡市オープンデータマップ データセット設定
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
    "id": "9f4f9b74-6f75-4178-8c82-ae16c0fb8924",
    "name": "塗分け用ポリゴンデータ",
    "size": 430407,
    "url": "https://data.bodik.jp/ja/dataset/edbdcd01-f532-4eb0-b3d2-326d1e0a4682/resource/9f4f9b74-6f75-4178-8c82-ae16c0fb8924/download/262064_kyoto_kameoka.geojson"
   }
  ]
 }
};
