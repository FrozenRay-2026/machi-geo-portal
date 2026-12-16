/* 宮崎市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宮崎市オープンデータマップ データセット設定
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
    "id": "c6683bfc-9d10-45cb-8050-82aadf925036",
    "name": "塗分け用ポリゴンデータ",
    "size": 3608396,
    "url": "https://data.bodik.jp/ja/dataset/d1aa1b7b-b5a5-450d-9ec3-750b792bbc85/resource/c6683bfc-9d10-45cb-8050-82aadf925036/download/452017miyazakimiyazaki.geojson"
   }
  ]
 }
};
