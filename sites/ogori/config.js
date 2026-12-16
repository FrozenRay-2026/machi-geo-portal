/* 小郡市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 小郡市オープンデータマップ データセット設定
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
    "id": "f12448cc-f4b6-4226-aa2f-5bad7fc901c7",
    "name": "ポリゴン",
    "size": 608743,
    "url": "https://data.bodik.jp/dataset/26bfd4eb-36de-4cc3-8801-51dcafc6beb0/resource/f12448cc-f4b6-4226-aa2f-5bad7fc901c7/download/402168fukuokaogori.geojson"
   }
  ]
 }
};
