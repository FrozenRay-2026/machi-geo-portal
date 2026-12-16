/* 浦添市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 浦添市オープンデータマップ データセット設定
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
    "id": "f9ec4fb0-f9ff-44db-b234-3a9327eb06cf",
    "name": "塗分け用ポリゴンデータ",
    "size": 433405,
    "url": "https://data.bodik.jp/dataset/fe1ae4bf-06e3-4f16-87e7-b67abe64f7a1/resource/f9ec4fb0-f9ff-44db-b234-3a9327eb06cf/download/472085_okinawa_urasoe.geojson"
   }
  ]
 }
};
