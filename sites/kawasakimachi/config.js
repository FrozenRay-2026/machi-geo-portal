/* 川崎町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 川崎町オープンデータマップ データセット設定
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
    "id": "90ff52e3-d658-4c2e-9193-6b5209a9e7a9",
    "name": "塗分け用ポリゴンデータ",
    "size": 312809,
    "url": "https://data.bodik.jp/dataset/2df735b3-ca7e-48de-88a6-fa0bbc8f443a/resource/90ff52e3-d658-4c2e-9193-6b5209a9e7a9/download/406058_fukuoka_kawasaki.geojson"
   }
  ]
 }
};
