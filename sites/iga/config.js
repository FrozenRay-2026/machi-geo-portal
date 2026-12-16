/* 伊賀市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 伊賀市オープンデータマップ データセット設定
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
    "id": "2c491b19-9cd3-4448-83b0-8f51517ccf4a",
    "name": "塗分け用ポリゴンデータ",
    "size": 766463,
    "url": "https://data.bodik.jp/ja/dataset/7f12cc29-01e1-4aeb-9ff5-365507dcbefd/resource/2c491b19-9cd3-4448-83b0-8f51517ccf4a/download/242161_mie_igacity.geojson"
   }
  ]
 }
};
