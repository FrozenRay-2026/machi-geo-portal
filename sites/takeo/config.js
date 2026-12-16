/* 武雄市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 武雄市オープンデータマップ データセット設定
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
    "id": "5964886a-89a9-4729-a3b1-9b31915b0fb6",
    "name": "塗分け用ポリゴンデータ",
    "size": 947006,
    "url": "https://data.bodik.jp/ja/dataset/d65607a2-bc3b-4c72-8936-9449d473c14c/resource/5964886a-89a9-4729-a3b1-9b31915b0fb6/download/412066sagatakeo.geojson"
   }
  ]
 }
};
