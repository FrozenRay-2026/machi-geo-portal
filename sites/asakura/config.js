/* 朝倉市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 朝倉市オープンデータマップ データセット設定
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
    "id": "f1a374ee-0406-474d-a8d3-a8524e05ff87",
    "name": "塗分け用ポリゴンデータ",
    "size": 1057153,
    "url": "https://data.bodik.jp/dataset/4c3377fb-8a7d-4e3d-ac3f-cdf756b14566/resource/f1a374ee-0406-474d-a8d3-a8524e05ff87/download/402281_fukuoka_asakura.geojson"
   }
  ]
 }
};
