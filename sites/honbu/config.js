/* 本部町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 本部町オープンデータマップ データセット設定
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
    "id": "97724ff8-cdf8-49d2-82de-568774b2d55f",
    "name": "塗分け用ポリゴンデータ",
    "size": 508009,
    "url": "https://data.bodik.jp/dataset/6242cf9c-3e76-4d8c-a449-527415fa1336/resource/97724ff8-cdf8-49d2-82de-568774b2d55f/download/473081_okinawa_motobu.geojson"
   }
  ]
 }
};
