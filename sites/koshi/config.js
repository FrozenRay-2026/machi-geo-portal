/* 合志市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 合志市オープンデータマップ データセット設定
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
    "id": "2fead88b-3785-4ba6-8768-fda7f52014e1",
    "name": "塗分け用ポリゴンデータ",
    "size": 264805,
    "url": "https://data.bodik.jp/dataset/48086ea7-cbe5-42e8-bd5e-59b928cd5bce/resource/2fead88b-3785-4ba6-8768-fda7f52014e1/download/432164_kumamoto_koshi.geojson"
   }
  ]
 }
};
