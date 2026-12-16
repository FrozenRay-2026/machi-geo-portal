/* 宮若市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宮若市オープンデータマップ データセット設定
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
    "id": "25cf599c-966d-4306-83e6-4e204c508553",
    "name": "塗分け用ポリゴンデータ",
    "size": 1181602,
    "url": "https://data.bodik.jp/ja/dataset/a76248da-e102-42e8-908e-d2c830dcd975/resource/25cf599c-966d-4306-83e6-4e204c508553/download/402265_fukuoka_miyawaka.geojson"
   }
  ]
 }
};
