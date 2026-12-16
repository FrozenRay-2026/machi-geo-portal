/* 大牟田市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大牟田市オープンデータマップ データセット設定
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
    "id": "068ba745-46ac-4f16-8bf0-dac35fd14fa7",
    "name": "塗分け用ポリゴンデータ",
    "size": 1237488,
    "url": "https://data.bodik.jp/dataset/d03d0c9a-d4ce-4df3-a336-0ddc43295bda/resource/068ba745-46ac-4f16-8bf0-dac35fd14fa7/download/402028fukuokaomuta.geojson"
   }
  ]
 }
};
