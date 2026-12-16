/* みやま市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* みやま市オープンデータマップ データセット設定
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
    "id": "112fd832-7e6d-4f7c-af76-e93b7e006f1c",
    "name": "塗分け用ポリゴンデータ",
    "size": 1067647,
    "url": "https://data.bodik.jp/dataset/18086217-72ee-4efc-a4e4-8d720a0d7661/resource/112fd832-7e6d-4f7c-af76-e93b7e006f1c/download/402290fukuokamiyama.geojson"
   }
  ]
 }
};
