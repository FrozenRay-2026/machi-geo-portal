/* 錦町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 錦町オープンデータマップ データセット設定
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
    "id": "848dc2e0-26ff-40fa-96a5-77991616a3b9",
    "name": "塗分け用ポリゴンデータ",
    "size": 290629,
    "url": "https://data.bodik.jp/dataset/ae717254-789e-45ec-9a31-b3f46a673311/resource/848dc2e0-26ff-40fa-96a5-77991616a3b9/download/435015_kumamoto_nishiki.geojson"
   }
  ]
 }
};
