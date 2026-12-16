/* 宜野座村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宜野座村オープンデータマップ データセット設定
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
    "id": "46bcc7c3-4938-4805-b4e3-21e48d66aed8",
    "name": "塗分け用ポリゴンデータ",
    "size": 204975,
    "url": "https://data.bodik.jp/ja/dataset/2384e6da-398a-46bc-a688-f379f79f6b51/resource/46bcc7c3-4938-4805-b4e3-21e48d66aed8/download/473138_okinawa_ginoza.geojson"
   }
  ]
 }
};
