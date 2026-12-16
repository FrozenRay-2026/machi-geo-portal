/* 大津町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大津町オープンデータマップ データセット設定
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
    "id": "4b747fb3-9020-47ab-be3f-29444eca97b2",
    "name": "塗分け用ポリゴンデータ",
    "size": 308866,
    "url": "https://data.bodik.jp/dataset/0e6e5447-37a7-43e3-9272-aba384e01899/resource/4b747fb3-9020-47ab-be3f-29444eca97b2/download/434035_kumamoto_oozu.geojson"
   }
  ]
 }
};
