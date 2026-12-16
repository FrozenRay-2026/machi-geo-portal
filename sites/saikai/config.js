/* 西海市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 西海市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット（西海市）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "202de12d-a2c3-4604-b55d-7e601c5925ea",
    "name": "塗分け用ポリゴンデータ",
    "size": 4650832,
    "url": "https://data.bodik.jp/ja/dataset/e2f24c4e-d12a-408f-9f26-582235ad1232/resource/202de12d-a2c3-4604-b55d-7e601c5925ea/download/422126nagasakisaikai.geojson"
   }
  ]
 }
};
