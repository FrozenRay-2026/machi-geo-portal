/* 加古川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 加古川市オープンデータマップ データセット設定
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
    "id": "ce527d41-2028-4056-b728-f728f1cd9454",
    "name": "塗分け用ポリゴンデータ",
    "size": 385712,
    "url": "https://data.bodik.jp/ja/dataset/0e711f13-e77c-492f-ac0b-bfdf11e15316/resource/ce527d41-2028-4056-b728-f728f1cd9454/download/282103_hyogo_kakogawa.geojson"
   }
  ]
 }
};
