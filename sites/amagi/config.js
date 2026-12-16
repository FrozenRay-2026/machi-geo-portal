/* 天城町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 天城町オープンデータマップ データセット設定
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
    "id": "4fc1756c-ee15-4594-9e2e-c391a906f6c5",
    "name": "塗分け用ポリゴンデータ",
    "size": 561505,
    "url": "https://data.bodik.jp/ja/dataset/9ca076b9-75e4-4de2-936b-5770aabed6c6/resource/4fc1756c-ee15-4594-9e2e-c391a906f6c5/download/465313_kagoshima_amagi.geojson"
   }
  ]
 }
};
