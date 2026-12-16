/* 南山城村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南山城村オープンデータマップ データセット設定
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
    "id": "6eb3f212-84d0-425c-999b-1e5277ac67cc",
    "name": "塗分け用ポリゴンデータ",
    "size": 42785,
    "url": "https://data.bodik.jp/dataset/a509681c-e817-4302-b41d-10428ab311b2/resource/6eb3f212-84d0-425c-999b-1e5277ac67cc/download/263672_kyoto_minamiyamashiro.geojson"
   }
  ]
 }
};
