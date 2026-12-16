/* 東串良町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 東串良町オープンデータマップ データセット設定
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
    "id": "64e95212-7d79-47a9-9f4a-2ea7ceef0f5e",
    "name": "塗分け用ポリゴンデータ",
    "size": 56565,
    "url": "https://data.bodik.jp/ja/dataset/258b29fa-2fc7-40d0-9aa5-34b3e9b91c14/resource/64e95212-7d79-47a9-9f4a-2ea7ceef0f5e/download/464821kagoshimahigashikushira.geojson"
   }
  ]
 }
};
