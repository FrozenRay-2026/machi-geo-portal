/* 東村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 東村オープンデータマップ データセット設定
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
    "id": "d8b69072-c7fa-4242-a8c2-86c5d31ee375",
    "name": "塗分け用ポリゴンデータ",
    "size": 401750,
    "url": "https://data.bodik.jp/dataset/5310917b-a60c-469e-addc-58fbbad44091/resource/d8b69072-c7fa-4242-a8c2-86c5d31ee375/download/473031_okinawa_higashi.geojson"
   }
  ]
 }
};
