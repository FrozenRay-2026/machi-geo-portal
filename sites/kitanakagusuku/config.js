/* 北中城村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 北中城村オープンデータマップ データセット設定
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
    "id": "328aef0f-fe7c-4695-9ff5-772230087e96",
    "name": "塗分け用ポリゴンデータ",
    "size": 135390,
    "url": "https://data.bodik.jp/dataset/75ec30f6-5a91-43e9-b986-c1070feca430/resource/328aef0f-fe7c-4695-9ff5-772230087e96/download/473278_okinawa_kitanakagusuku.geojson"
   }
  ]
 }
};
