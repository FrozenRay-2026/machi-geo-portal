/* 松浦市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 松浦市オープンデータマップ データセット設定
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
    "id": "d99bbe2a-4988-4ab5-a8ec-c7c6e928e4cc",
    "name": "塗分け用ポリゴンデータ",
    "size": 1181127,
    "url": "https://data.bodik.jp/ja/dataset/8ec5683a-4cf7-4aa0-bd75-6df009bf7c9f/resource/d99bbe2a-4988-4ab5-a8ec-c7c6e928e4cc/download/422088nagasakimatsuura.geojson"
   }
  ]
 }
};
