/* 新庄市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 新庄市オープンデータマップ データセット設定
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
    "id": "50dd19a4-2ba3-4ec8-b82f-f9d2774c8636",
    "name": "塗分け用ポリゴンデータ",
    "size": 156041,
    "url": "https://data.bodik.jp/ja/dataset/6da43e50-71a5-4364-a6ba-67a4bec2ecec/resource/50dd19a4-2ba3-4ec8-b82f-f9d2774c8636/download/062057_yamagata_shinjo.geojson"
   }
  ]
 }
};
