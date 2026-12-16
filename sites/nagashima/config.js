/* 長島町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 長島町オープンデータマップ データセット設定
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
    "id": "818a2296-8adb-4e13-a958-a7c337c3a7f4",
    "name": "塗分け用ポリゴンデータ",
    "size": 1565902,
    "url": "https://data.bodik.jp/dataset/d0c7be9f-2675-4cc5-b231-db735171754d/resource/818a2296-8adb-4e13-a958-a7c337c3a7f4/download/464040_kagoshima_nagashima.geojson"
   }
  ]
 }
};
