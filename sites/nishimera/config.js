/* 西米良村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 西米良村オープンデータマップ データセット設定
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
    "id": "a8bcb14d-e6fb-4d91-ac3c-8fa6b149a562",
    "name": "塗分け用ポリゴンデータ",
    "size": 99449,
    "url": "https://data.bodik.jp/ja/dataset/c4b2ca8c-92e3-48e3-8d8a-ef5e304f4bbf/resource/a8bcb14d-e6fb-4d91-ac3c-8fa6b149a562/download/454036miyazakinishimera.geojson"
   }
  ]
 }
};
