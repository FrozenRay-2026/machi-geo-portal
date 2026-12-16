/* 南城市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南城市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "その他": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "cd89927f-6a24-4b51-a612-f01450ea3739",
    "name": "塗分け用ポリゴンデータ",
    "size": 675780,
    "url": "https://data.bodik.jp/dataset/1e3e64a2-05e8-4a8d-bc58-681711e86cc9/resource/cd89927f-6a24-4b51-a612-f01450ea3739/download/472158_okinawa_nanjo.geojson"
   }
  ]
 }
};
