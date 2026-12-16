/* 久万高原町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 久万高原町オープンデータマップ データセット設定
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
    "id": "bddd4538-99b2-41ea-a796-7bc940f4b4ae",
    "name": "塗分け用ポリゴンデータ",
    "size": 188814,
    "url": "https://data.bodik.jp/dataset/9d356de2-f380-47bf-8df0-36f64c7c6f96/resource/bddd4538-99b2-41ea-a796-7bc940f4b4ae/download/383864_ehime_kumakogen.geojson"
   }
  ]
 }
};
