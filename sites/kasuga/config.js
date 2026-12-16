/* 春日市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 春日市オープンデータマップ データセット設定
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
    "id": "daaea58f-d12a-4806-a897-8e2e04eda24d",
    "name": "塗分け用ポリゴンデータ",
    "size": 731378,
    "url": "https://data.bodik.jp/dataset/c1fd9138-320d-4993-ad1e-6276ee266382/resource/daaea58f-d12a-4806-a897-8e2e04eda24d/download/402184fukuokakasuga.geojson"
   }
  ]
 }
};
