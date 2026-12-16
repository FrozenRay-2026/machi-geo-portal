/* 菊陽町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 菊陽町オープンデータマップ データセット設定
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
    "id": "0e78c3d8-c9c2-4411-b995-7cf388c7c5c0",
    "name": "塗分け用ポリゴンデータ",
    "size": 185219,
    "url": "https://data.bodik.jp/ja/dataset/1a9a25b8-2efc-45c7-b6fe-22cae3bd2288/resource/0e78c3d8-c9c2-4411-b995-7cf388c7c5c0/download/434043_kumamoto_kikuyo.geojson"
   }
  ]
 }
};
