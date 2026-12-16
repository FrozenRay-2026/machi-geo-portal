/* 筑後市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 筑後市オープンデータマップ データセット設定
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
    "id": "05c33fb3-bc8c-4d55-9791-d515f1769a2f",
    "name": "塗分け用ポリゴンデータ",
    "size": 292519,
    "url": "https://data.bodik.jp/ja/dataset/8ec89bbf-689e-4ce8-a947-40fb1d019039/resource/05c33fb3-bc8c-4d55-9791-d515f1769a2f/download/402117fukuokachikugo.geojson"
   }
  ]
 }
};
