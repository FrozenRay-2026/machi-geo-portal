/* 伊是名村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 伊是名村オープンデータマップ データセット設定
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
    "id": "fcd684ca-5233-46b2-bc5d-379db6fb0f2d",
    "name": "塗分け用ポリゴンデータ",
    "size": 58895,
    "url": "https://data.bodik.jp/dataset/8a9db826-6d00-45e3-97f1-9de04a746428/resource/fcd684ca-5233-46b2-bc5d-379db6fb0f2d/download/473600_okinawa_izena.geojson"
   }
  ]
 }
};
