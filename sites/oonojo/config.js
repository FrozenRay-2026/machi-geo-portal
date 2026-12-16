/* 大野城市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大野城市オープンデータマップ データセット設定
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
    "id": "bae4de72-8870-4cfc-983b-1ef11700dc95",
    "name": "塗分け用ポリゴンデータ",
    "size": 552269,
    "url": "https://data.bodik.jp/dataset/19a87579-b787-42ce-b4c2-2c0966038305/resource/bae4de72-8870-4cfc-983b-1ef11700dc95/download/402192fukuokaonojo.geojson"
   }
  ]
 }
};
