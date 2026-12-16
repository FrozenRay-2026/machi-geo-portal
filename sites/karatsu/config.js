/* 唐津市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 唐津市オープンデータマップ データセット設定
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
    "id": "327d3e8c-f8ab-4263-9fd6-81b56e15e169",
    "name": "塗分け用ポリゴンデータ",
    "size": 3527836,
    "url": "https://data.bodik.jp/dataset/4ba5585a-805b-4633-ae42-34e51ca75089/resource/327d3e8c-f8ab-4263-9fd6-81b56e15e169/download/412023_saga_karatsu.geojson"
   }
  ]
 }
};
