/* 九重町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 九重町オープンデータマップ データセット設定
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
    "id": "07b26511-f267-436c-a936-48b4b83dc68a",
    "name": "塗分け用ポリゴンデータ",
    "size": 313785,
    "url": "https://data.bodik.jp/dataset/75fc2fac-9e5d-42e4-8508-f4d136eeb4d3/resource/07b26511-f267-436c-a936-48b4b83dc68a/download/444618oitakokonoe.geojson"
   }
  ]
 }
};
