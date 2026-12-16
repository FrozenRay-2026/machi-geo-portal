/* 向日市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 向日市オープンデータマップ データセット設定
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
    "id": "f577a593-5272-40c2-8ef7-13a45cdaaa48",
    "name": "塗分け用ポリゴンデータ",
    "size": 138871,
    "url": "https://data.bodik.jp/ja/dataset/d773ced8-7b37-4ae8-83e5-81abd208a58f/resource/f577a593-5272-40c2-8ef7-13a45cdaaa48/download/262081_kyoto_muko.geojson"
   }
  ]
 }
};
