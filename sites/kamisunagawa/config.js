/* 上砂川町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 上砂川町オープンデータマップ データセット設定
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
    "id": "ff94a127-8315-478d-a907-13c730b888b3",
    "name": "塗分け用ポリゴンデータ",
    "size": 22922,
    "url": "https://data.bodik.jp/dataset/fd35287a-42a4-468b-a495-a866dfc5a4ed/resource/ff94a127-8315-478d-a907-13c730b888b3/download/014257_hokkaido_kamisunagawa.geojson"
   }
  ]
 }
};
