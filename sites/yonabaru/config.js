/* 与那原町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 与那原町オープンデータマップ データセット設定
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
    "id": "b7575f2c-6055-4b4a-9bc0-331133b9ce0e",
    "name": "塗分け用ポリゴンデータ",
    "size": 58574,
    "url": "https://data.bodik.jp/dataset/7718e86a-a9e4-480b-adb0-b91b7748405e/resource/b7575f2c-6055-4b4a-9bc0-331133b9ce0e/download/473481_okinawa_yonabaru.geojson"
   }
  ]
 }
};
