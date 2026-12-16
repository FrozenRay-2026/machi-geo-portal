/* 紀の川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 紀の川市オープンデータマップ データセット設定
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
    "id": "b01e0e3b-297f-40b8-8786-df0f254ee155",
    "name": "塗分け用ポリゴンデータ",
    "size": 499183,
    "url": "https://data.bodik.jp/ja/dataset/2ef613f3-6c30-46c5-b55f-88801353425f/resource/b01e0e3b-297f-40b8-8786-df0f254ee155/download/302082_wakayama_kinokawa.geojson"
   }
  ]
 }
};
