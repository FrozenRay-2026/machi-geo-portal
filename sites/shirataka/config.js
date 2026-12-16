/* 白鷹町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 白鷹町オープンデータマップ データセット設定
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
    "id": "4f478f62-014e-486f-aae0-c502bdbb72a0",
    "name": "塗分け用ポリゴンデータ",
    "size": 216983,
    "url": "https://data.bodik.jp/dataset/c4620ea7-fe8c-4b51-a862-87db921047cf/resource/4f478f62-014e-486f-aae0-c502bdbb72a0/download/064025_yamagata_shirataka.geojson"
   }
  ]
 }
};
