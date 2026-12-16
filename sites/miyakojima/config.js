/* 宮古島市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宮古島市オープンデータマップ データセット設定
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
    "id": "5255e58d-ff4f-4475-8ce0-2cef059eab8e",
    "name": "塗分け用ポリゴンデータ",
    "size": 809736,
    "url": "https://data.bodik.jp/dataset/8270a911-0f58-4320-be73-03784b95b921/resource/5255e58d-ff4f-4475-8ce0-2cef059eab8e/download/472140_okinawa_miyakojima.geojson"
   }
  ]
 }
};
