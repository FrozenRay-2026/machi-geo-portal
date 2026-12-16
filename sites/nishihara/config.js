/* 西原村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 西原村オープンデータマップ データセット設定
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
    "id": "711e3821-00f8-498a-83fc-b18fb62e0ea4",
    "name": "塗分け用ポリゴンデータ",
    "size": 306792,
    "url": "https://data.bodik.jp/dataset/799539b4-9f98-45d4-954c-e0b0331bb095/resource/711e3821-00f8-498a-83fc-b18fb62e0ea4/download/434329_kumamoto_nishiharavill.geojson"
   }
  ]
 }
};
