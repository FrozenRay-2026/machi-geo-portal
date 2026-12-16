/* 串間市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 串間市オープンデータマップ データセット設定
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
    "id": "1f653028-5989-4a6e-84bf-75dc8ed8272a",
    "name": "塗分け用ポリゴンデータ",
    "size": 733500,
    "url": "https://data.bodik.jp/dataset/227cb696-3638-467d-a113-887fbbba9877/resource/1f653028-5989-4a6e-84bf-75dc8ed8272a/download/452076miyazakikushima.geojson"
   }
  ]
 }
};
