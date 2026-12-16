/* 南丹市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南丹市オープンデータマップ データセット設定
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
    "id": "d3bfcdd0-7b78-42f9-b073-3554842b32f4",
    "name": "塗分け用ポリゴンデータ",
    "size": 446088,
    "url": "https://data.bodik.jp/dataset/39a1dfcd-957c-4f48-8cf5-ba101d707bac/resource/d3bfcdd0-7b78-42f9-b073-3554842b32f4/download/262137_kyoto_nantan.geojson"
   }
  ]
 }
};
