/* 上天草市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 上天草市オープンデータマップ データセット設定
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
    "id": "8276eb3c-3f3d-4912-a03a-6bec9fd07e4f",
    "name": "塗分け用ポリゴンデータ",
    "size": 1875799,
    "url": "https://data.bodik.jp/dataset/89e19bf8-1410-4258-9077-30d7880a6951/resource/8276eb3c-3f3d-4912-a03a-6bec9fd07e4f/download/432121_kumamoto_kamiamakusa.geojson"
   }
  ]
 }
};
