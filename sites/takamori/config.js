/* 高森町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 高森町オープンデータマップ データセット設定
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
    "id": "c1a95896-00e8-48bf-ad54-4cb1efa42a15",
    "name": "塗分け用ポリゴンデータ",
    "size": 220055,
    "url": "https://data.bodik.jp/dataset/175bbfca-3e9f-48a8-b8d6-0cdd54c3a24b/resource/c1a95896-00e8-48bf-ad54-4cb1efa42a15/download/434281_kumamoto_takamori.geojson"
   }
  ]
 }
};
