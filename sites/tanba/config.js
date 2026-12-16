/* 丹波市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 丹波市オープンデータマップ データセット設定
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
    "id": "907a5864-6d79-492b-8080-74397879cbd4",
    "name": "塗分け用ポリゴンデータ",
    "size": 652915,
    "url": "https://data.bodik.jp/ja/dataset/953bdbf8-8e5b-4f05-9027-745490a2bef5/resource/907a5864-6d79-492b-8080-74397879cbd4/download/282235_hyogo_tamba.geojson"
   }
  ]
 }
};
