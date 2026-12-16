/* 広川町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 広川町オープンデータマップ データセット設定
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
    "id": "313539cf-e5a8-412e-9a0d-37ffb6015661",
    "name": "塗分け用ポリゴンデータ",
    "size": 315452,
    "url": "https://data.bodik.jp/dataset/af77062e-7a67-4b71-b942-26e0504409a9/resource/313539cf-e5a8-412e-9a0d-37ffb6015661/download/405442fukuokahirokawa.geojson"
   }
  ]
 }
};
