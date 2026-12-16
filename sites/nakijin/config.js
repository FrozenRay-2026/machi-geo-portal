/* 今帰仁村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 今帰仁村オープンデータマップ データセット設定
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
    "id": "dbb19004-0ef6-46fd-8c65-8cab08a9d4e1",
    "name": "塗分け用ポリゴンデータ",
    "size": 463737,
    "url": "https://data.bodik.jp/dataset/af3b02b4-455c-4f70-b635-1196d977e2b5/resource/dbb19004-0ef6-46fd-8c65-8cab08a9d4e1/download/473065_okinawa_nakijin.geojson"
   }
  ]
 }
};
