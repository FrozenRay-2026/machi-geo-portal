/* 宇美町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 宇美町オープンデータマップ データセット設定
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
    "id": "390e9f2d-3470-4af8-87ef-0d996af110bf",
    "name": "塗分け用ポリゴンデータ",
    "size": 502254,
    "url": "https://data.bodik.jp/ja/dataset/a4dac0a1-7df3-4d36-82c0-76915ce93473/resource/390e9f2d-3470-4af8-87ef-0d996af110bf/download/403415fukuokaumi.geojson"
   }
  ]
 }
};
