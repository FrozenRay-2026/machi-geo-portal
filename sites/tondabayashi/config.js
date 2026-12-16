/* 富田林市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 富田林市オープンデータマップ データセット設定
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
    "id": "7f535b98-a512-4f54-9bb4-e4366318cbe4",
    "name": "塗分け用ポリゴンデータ",
    "size": 207023,
    "url": "https://data.bodik.jp/ja/dataset/5deaabc6-36c7-49fb-8b28-6474c6fc99e8/resource/7f535b98-a512-4f54-9bb4-e4366318cbe4/download/272141_osaka_tondabayashi.geojson"
   }
  ]
 }
};
