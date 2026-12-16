/* 香春町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 香春町オープンデータマップ データセット設定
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
    "id": "8b76bac6-c8bf-4f09-bbac-d5f087a704e7",
    "name": "塗分け用ポリゴンデータ",
    "size": 170172,
    "url": "https://data.bodik.jp/dataset/e808adee-a64f-4970-99a4-120284234d61/resource/8b76bac6-c8bf-4f09-bbac-d5f087a704e7/download/406015fukuokakawara.geojson"
   }
  ]
 }
};
