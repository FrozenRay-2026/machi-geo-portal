/* 舞鶴市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 舞鶴市オープンデータマップ データセット設定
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
    "id": "b9d75e9c-aa97-46ff-ba60-6bc666244200",
    "name": "塗分け用ポリゴンデータ",
    "size": 1229730,
    "url": "https://data.bodik.jp/ja/dataset/7be2e188-137b-4d8d-b8a2-49e45ff5f5fa/resource/b9d75e9c-aa97-46ff-ba60-6bc666244200/download/262021_kyoto_maizuru.geojson"
   }
  ]
 }
};
