/* 笠置町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 笠置町オープンデータマップ データセット設定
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
    "id": "9e533b2f-ac87-4e26-802b-47fe5b6d5202",
    "name": "塗分け用ポリゴンデータ",
    "size": 33070,
    "url": "https://data.bodik.jp/dataset/901be984-6790-4471-bd93-b60d5f8df014/resource/9e533b2f-ac87-4e26-802b-47fe5b6d5202/download/263648_kyoto_kasagi.geojson"
   }
  ]
 }
};
