/* 甲良町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 甲良町オープンデータマップ データセット設定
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
    "id": "0e101b8c-fb62-4e9f-81db-ff8b11596943",
    "name": "塗分け用ポリゴンデータ",
    "size": 22167,
    "url": "https://data.bodik.jp/dataset/cea99461-5258-490b-8891-c8df9fd3f5ce/resource/0e101b8c-fb62-4e9f-81db-ff8b11596943/download/254428_shiga_koura.geojson"
   }
  ]
 }
};
