/* うきは市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* うきは市オープンデータマップ データセット設定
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
    "id": "6e228fa3-41d3-4d3f-b77b-b21d69bac093",
    "name": "ポリゴン",
    "size": 406381,
    "url": "https://data.bodik.jp/ja/dataset/9dc06f65-69f0-448b-b346-cb6fc826cab2/resource/6e228fa3-41d3-4d3f-b77b-b21d69bac093/download/402257fukuokaukiha.geojson"
   }
  ]
 }
};
