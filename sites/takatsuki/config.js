/* 高槻市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 高槻市オープンデータマップ データセット設定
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
    "id": "3811bd76-f4b6-4e72-afd6-7e00a102bc7a",
    "name": "塗分け用ポリゴンデータ",
    "size": 373786,
    "url": "https://data.bodik.jp/dataset/71606634-70df-45a3-adb9-20c890e0ab1d/resource/3811bd76-f4b6-4e72-afd6-7e00a102bc7a/download/272078_osaka_takatsuki.geojson"
   }
  ]
 }
};
