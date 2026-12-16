/* 人吉市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 人吉市オープンデータマップ データセット設定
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
    "id": "53a443ad-4f99-4e00-8e27-2c3065b2dd84",
    "name": "塗分け用ポリゴンデータ",
    "size": 1097911,
    "url": "https://data.bodik.jp/dataset/4d198a5d-6546-4700-901c-1a6fced21dfa/resource/53a443ad-4f99-4e00-8e27-2c3065b2dd84/download/432032_kumamoto_hitoyoshi.geojson"
   }
  ]
 }
};
