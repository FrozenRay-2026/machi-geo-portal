/* 浦安市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 浦安市オープンデータマップ データセット設定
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
    "id": "04d6a65b-5334-459b-8505-04cbc2884672",
    "name": "塗分け用ポリゴンデータ",
    "size": 48554,
    "url": "https://data.bodik.jp/ja/dataset/5e485b8b-8d62-464f-ad31-789b6a235b30/resource/04d6a65b-5334-459b-8505-04cbc2884672/download/122271_chiba_urayasu.geojson"
   }
  ]
 }
};
