/* 南阿蘇村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南阿蘇村オープンデータマップ データセット設定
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
    "id": "a50b47da-a2b6-4301-be96-242b6816d75b",
    "name": "塗分け用ポリゴンデータ",
    "size": 270757,
    "url": "https://data.bodik.jp/ja/dataset/64b9a29b-d7f0-4f18-995f-6ed84faece0a/resource/a50b47da-a2b6-4301-be96-242b6816d75b/download/434337_kumamoto_minamiaso.geojson"
   }
  ]
 }
};
