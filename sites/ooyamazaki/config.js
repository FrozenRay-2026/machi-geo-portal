/* 大山崎町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大山崎町オープンデータマップ データセット設定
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
    "id": "d91ab928-d94a-41d9-950e-60e0387f5320",
    "name": "塗分け用ポリゴンデータ",
    "size": 65121,
    "url": "https://data.bodik.jp/ja/dataset/f01c2e0e-94c8-4b54-9728-db7f14659c2f/resource/d91ab928-d94a-41d9-950e-60e0387f5320/download/263036_kyoto_oyamazaki.geojson"
   }
  ]
 }
};
