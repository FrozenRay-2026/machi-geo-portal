/* 和束町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 和束町オープンデータマップ データセット設定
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
    "id": "9a26fcdf-7175-4e95-91ee-789b2c98acde",
    "name": "塗分け用ポリゴンデータ",
    "size": 81534,
    "url": "https://data.bodik.jp/ja/dataset/79d82de2-9290-4cf2-addd-00cbdd81edc5/resource/9a26fcdf-7175-4e95-91ee-789b2c98acde/download/263656_kyoto_wazuka.geojson"
   }
  ]
 }
};
