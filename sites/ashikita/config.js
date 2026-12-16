/* 芦北町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 芦北町オープンデータマップ データセット設定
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
    "id": "835eaaf0-e69b-42cb-b7f2-68bdcd8b8449",
    "name": "塗分け用ポリゴンデータ",
    "size": 1376818,
    "url": "https://data.bodik.jp/dataset/3673f0d7-bd1a-4f98-bf93-cb2faa88ff3e/resource/835eaaf0-e69b-42cb-b7f2-68bdcd8b8449/download/434825_kumamoto_ashikita.geojson"
   }
  ]
 }
};
