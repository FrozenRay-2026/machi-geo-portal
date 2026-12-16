/* 宇治田原町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宇治田原町オープンデータマップ データセット設定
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
    "id": "6cbe3869-9e12-45f3-b538-e312d492e297",
    "name": "塗分け用ポリゴンデータ",
    "size": 59326,
    "url": "https://data.bodik.jp/dataset/50cd1a63-a04b-40ac-9442-4e611dbe64bd/resource/6cbe3869-9e12-45f3-b538-e312d492e297/download/263443_kyoto_ujitawara.geojson"
   }
  ]
 }
};
