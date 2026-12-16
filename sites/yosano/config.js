/* 与謝野町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 与謝野町オープンデータマップ データセット設定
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
    "id": "3c094d79-05e7-47d3-8b9d-cd45f8ebea97",
    "name": "塗分け用ポリゴンデータ",
    "size": 113100,
    "url": "https://data.bodik.jp/dataset/b8801ae9-ed5a-4226-bfad-8dea53b9ed96/resource/3c094d79-05e7-47d3-8b9d-cd45f8ebea97/download/264652_kyoto_yosano.geojson"
   }
  ]
 }
};
