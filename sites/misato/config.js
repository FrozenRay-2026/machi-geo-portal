/* 美里町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 美里町オープンデータマップ データセット設定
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
    "id": "25cb5771-9420-4390-95bf-5064aa639443",
    "name": "塗分け用ポリゴンデータ",
    "size": 611235,
    "url": "https://data.bodik.jp/dataset/1ad01652-1136-4be2-94d3-4f01520c9162/resource/25cb5771-9420-4390-95bf-5064aa639443/download/433489_kumamoto_misatotown.geojson"
   }
  ]
 }
};
