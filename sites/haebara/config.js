/* 南風原町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南風原町オープンデータマップ データセット設定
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
    "id": "1c895f4d-d5e1-4141-82c1-bcdfb65ac07a",
    "name": "塗分け用ポリゴンデータ",
    "size": 121755,
    "url": "https://data.bodik.jp/dataset/f8d4e8fa-dca9-47b9-9fb7-cdd6a36cf978/resource/1c895f4d-d5e1-4141-82c1-bcdfb65ac07a/download/473502_okinawa_haebaru.geojson"
   }
  ]
 }
};
