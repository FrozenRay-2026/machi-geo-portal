/* 近江八幡市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 近江八幡市オープンデータマップ データセット設定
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
    "id": "6b126617-2ffa-4a8f-95ab-9bcbfc618e3b",
    "name": "塗分け用ポリゴンデータ",
    "size": 246969,
    "url": "https://data.bodik.jp/ja/dataset/76fe6268-7290-4502-a590-d657c0ede506/resource/6b126617-2ffa-4a8f-95ab-9bcbfc618e3b/download/252042_shiga_omihachiman.geojson"
   }
  ]
 }
};
