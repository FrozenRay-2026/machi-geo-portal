/* 須賀川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 須賀川市オープンデータマップ データセット設定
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
    "id": "f526e190-3501-4446-b2cb-f93c0ba8e54c",
    "name": "塗分け用ポリゴンデータ",
    "size": 523391,
    "url": "https://data.bodik.jp/ja/dataset/1d6b68b3-a89c-415a-a532-473cf94fa95b/resource/f526e190-3501-4446-b2cb-f93c0ba8e54c/download/072079_fukushima_sukagawa.geojson"
   }
  ]
 }
};
