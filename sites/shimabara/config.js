/* 島原市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 島原市オープンデータマップ データセット設定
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
    "id": "e2ae24d8-6c31-41ec-878d-e83cfa8e4547",
    "name": "塗分け用ポリゴンデータ",
    "size": 1428136,
    "url": "https://data.bodik.jp/dataset/bc8922a9-34e4-48fc-8fc2-6b35649ecb44/resource/e2ae24d8-6c31-41ec-878d-e83cfa8e4547/download/422037_nagasaki_shimabara.geojson"
   }
  ]
 }
};
