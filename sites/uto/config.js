/* 宇土市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宇土市オープンデータマップ データセット設定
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
    "id": "7c1c1f4e-11b5-423e-898a-5ee85c95d484",
    "name": "塗分け用ポリゴンデータ",
    "size": 719854,
    "url": "https://data.bodik.jp/dataset/45a49582-09c7-4662-a991-d20495670018/resource/7c1c1f4e-11b5-423e-898a-5ee85c95d484/download/432113_kumamoto_utocity.geojson"
   }
  ]
 }
};
