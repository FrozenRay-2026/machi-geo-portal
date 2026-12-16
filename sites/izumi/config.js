/* 出水市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 出水市オープンデータマップ データセット設定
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
    "id": "df502b34-0b7c-455a-9b93-8cf5a414e823",
    "name": "塗分け用ポリゴンデータ",
    "size": 800292,
    "url": "https://data.bodik.jp/dataset/b92554f6-0728-4c33-9413-c872e5de4caf/resource/df502b34-0b7c-455a-9b93-8cf5a414e823/download/462080_kagoshima_izumicity.geojson"
   }
  ]
 }
};
