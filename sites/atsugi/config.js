/* 厚木市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 厚木市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "8a7fcc12-c504-4c59-b48a-a402e6660250",
    "name": "塗分け用ポリゴンデータ",
    "size": 216364,
    "url": "https://data.bodik.jp/ja/dataset/e9253243-048a-48f4-b421-4bd62668383a/resource/8a7fcc12-c504-4c59-b48a-a402e6660250/download/142123_kanagawa_atsugi.geojson"
   }
  ]
 }
};
