/* 御浜町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 御浜町オープンデータマップ データセット設定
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
    "id": "2f7d5b4e-4769-46ee-b7d8-804e1c3bbf3e",
    "name": "塗分け用ポリゴンデータ",
    "size": 56492,
    "url": "https://data.bodik.jp/dataset/23486621-dfe9-4c72-987d-aa956e5eff82/resource/2f7d5b4e-4769-46ee-b7d8-804e1c3bbf3e/download/245615_mie_mihama.geojson"
   }
  ]
 }
};
