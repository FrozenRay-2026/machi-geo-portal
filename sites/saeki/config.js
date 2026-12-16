/* 佐伯市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 佐伯市オープンデータマップ データセット設定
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
    "id": "d9b5161d-e07a-4a18-ac25-15c8f9d30b42",
    "name": "塗分け用ポリゴンデータ",
    "size": 4639434,
    "url": "https://data.bodik.jp/dataset/37cfdcca-1699-4792-b16b-bd349687a502/resource/d9b5161d-e07a-4a18-ac25-15c8f9d30b42/download/442054oitasaiki.geojson"
   }
  ]
 }
};
