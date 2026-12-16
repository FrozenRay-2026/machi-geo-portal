/* 新富町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 新富町オープンデータマップ データセット設定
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
    "id": "5bff02ad-41d6-4106-92f5-261b73772e1a",
    "name": "塗分け用ポリゴンデータ",
    "size": 536641,
    "url": "https://data.bodik.jp/ja/dataset/520c11d2-9a2e-453c-b330-5eabc7ff8238/resource/5bff02ad-41d6-4106-92f5-261b73772e1a/download/454028_miyazaki_shintomi.geojson"
   }
  ]
 }
};
