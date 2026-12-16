/* 福智町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 福智町オープンデータマップ データセット設定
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
    "id": "34a3b08c-ea12-4399-a44c-8345e52435d8",
    "name": "塗分け用ポリゴンデータ",
    "size": 223425,
    "url": "https://data.bodik.jp/ja/dataset/6ed606c4-d312-4286-87b2-7fa9a52b5ab1/resource/34a3b08c-ea12-4399-a44c-8345e52435d8/download/406104_fukuoka_fukuchi.geojson"
   }
  ]
 }
};
