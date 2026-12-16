/* 垂水市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 垂水市オープンデータマップ データセット設定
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
    "id": "e30864e3-a8d7-4934-b648-6cd7f4ad5825",
    "name": "塗分け用ポリゴンデータ",
    "size": 769326,
    "url": "https://data.bodik.jp/ja/dataset/78ca217e-9965-4e55-81a2-846c698083e4/resource/e30864e3-a8d7-4934-b648-6cd7f4ad5825/download/462144kagoshimatarumizu.geojson"
   }
  ]
 }
};
