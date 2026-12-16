/* 玉城町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 玉城町オープンデータマップ データセット設定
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
    "id": "05cd3675-67d6-453a-8bb2-3b0d6e920653",
    "name": "塗分け用ポリゴンデータ",
    "size": 91267,
    "url": "https://data.bodik.jp/dataset/9fdb57a0-f205-4dd1-98e0-8992307b9107/resource/05cd3675-67d6-453a-8bb2-3b0d6e920653/download/244619_mie_tamaki.geojson"
   }
  ]
 }
};
