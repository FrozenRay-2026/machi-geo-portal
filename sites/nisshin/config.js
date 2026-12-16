/* 日進市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 日進市オープンデータマップ データセット設定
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
    "id": "afefb32c-b776-49a4-8d17-0359ffe3bff5",
    "name": "塗分け用ポリゴンデータ",
    "size": 113525,
    "url": "https://data.bodik.jp/ja/dataset/80319f8c-a0ae-4174-afed-756c6a056fc4/resource/afefb32c-b776-49a4-8d17-0359ffe3bff5/download/232301_aichi_nisshin.geojson"
   }
  ]
 }
};
