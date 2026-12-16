/* 海士町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 海士町オープンデータマップ データセット設定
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
    "id": "f91598c5-cd25-4771-9000-40f41e6a109e",
    "name": "塗分け用ポリゴンデータ",
    "size": 72593,
    "url": "https://data.bodik.jp/dataset/de278c03-d3ea-45be-8580-ad009bdc64b6/resource/f91598c5-cd25-4771-9000-40f41e6a109e/download/325252_shimane_amatown.geojson"
   }
  ]
 }
};
