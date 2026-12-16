/* 松阪市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 松阪市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "【三重県松阪市】オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "546da095-3ad2-4d6f-98d5-875be44e66d4",
    "name": "【三重県松阪市】塗分け用ポリゴンデータ",
    "size": 684461,
    "url": "https://data.bodik.jp/dataset/390cbea8-4885-4a9f-a0bb-e23c7812fe3a/resource/546da095-3ad2-4d6f-98d5-875be44e66d4/download/242047_mie_matsusaka.geojson"
   }
  ]
 }
};
