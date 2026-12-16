/* 佐々町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 佐々町オープンデータマップ データセット設定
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
    "id": "8fe5240f-4ca1-42f1-88f7-b9f5c9fc3e4b",
    "name": "塗分け用ポリゴンデータ",
    "size": 240057,
    "url": "https://data.bodik.jp/ja/dataset/89de3bc8-d03a-4fa4-98ab-c42818f2c898/resource/8fe5240f-4ca1-42f1-88f7-b9f5c9fc3e4b/download/423912_nagasaki_saza.geojson"
   }
  ]
 }
};
