/* 井手町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 井手町オープンデータマップ データセット設定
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
    "id": "50c8ff61-d0a4-42ba-8976-f2cff38955de",
    "name": "塗分け用ポリゴンデータ",
    "size": 36766,
    "url": "https://data.bodik.jp/dataset/0586c020-4f14-40ae-83fe-fbfd07e31dcd/resource/50c8ff61-d0a4-42ba-8976-f2cff38955de/download/263435_kyoto_ide.geojson"
   }
  ]
 }
};
