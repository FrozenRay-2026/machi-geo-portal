/* 豊見城市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 豊見城市オープンデータマップ データセット設定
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
    "id": "6c17827c-a997-4d46-8249-178e5155583f",
    "name": "塗分け用ポリゴンデータ",
    "size": 239442,
    "url": "https://data.bodik.jp/dataset/ab919bcd-c3b2-43bb-8b2b-b352d045e774/resource/6c17827c-a997-4d46-8249-178e5155583f/download/472123_okinawa_tomigusuku.geojson"
   }
  ]
 }
};
