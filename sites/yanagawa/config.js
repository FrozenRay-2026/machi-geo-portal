/* 柳川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 柳川市オープンデータマップ データセット設定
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
    "id": "21533d13-e47a-42fd-914f-9854115fc903",
    "name": "塗分け用ポリゴンデータ",
    "size": 859034,
    "url": "https://data.bodik.jp/dataset/ce3c894d-bc13-41cf-91eb-ff5be33d19be/resource/21533d13-e47a-42fd-914f-9854115fc903/download/402079fukuokayanagawa.geojson"
   }
  ]
 }
};
