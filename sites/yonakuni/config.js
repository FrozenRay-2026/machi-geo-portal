/* 与那国町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 与那国町オープンデータマップ データセット設定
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
    "id": "b8be779e-eb6d-439f-b0f2-11bb8276e944",
    "name": "塗分け用ポリゴンデータ",
    "size": 149032,
    "url": "https://data.bodik.jp/dataset/0c19bacc-2ecd-40a7-b7c8-1daa98cc1466/resource/b8be779e-eb6d-439f-b0f2-11bb8276e944/download/473821_okinawa_yonaguni.geojson"
   }
  ]
 }
};
