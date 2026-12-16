/* 錦江町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 錦江町オープンデータマップ データセット設定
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
    "id": "1cf3fa4b-9308-4e92-82a7-4354921b66cc",
    "name": "塗分け用ポリゴンデータ",
    "size": 278964,
    "url": "https://data.bodik.jp/ja/dataset/6232c961-218b-4035-9e29-4666884c9b4d/resource/1cf3fa4b-9308-4e92-82a7-4354921b66cc/download/464902kagoshimakinko.geojson"
   }
  ]
 }
};
