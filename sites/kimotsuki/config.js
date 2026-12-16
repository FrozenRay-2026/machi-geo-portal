/* 肝付町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 肝付町オープンデータマップ データセット設定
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
    "id": "eaa282b9-8797-41c3-9204-2370c0abcfd9",
    "name": "塗分け用ポリゴンデータ",
    "size": 1105315,
    "url": "https://data.bodik.jp/dataset/19b4c662-cc80-4d20-8809-472710af577b/resource/eaa282b9-8797-41c3-9204-2370c0abcfd9/download/464929kagoshimakimotsuki.geojson"
   }
  ]
 }
};
