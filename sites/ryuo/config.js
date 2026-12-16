/* 竜王町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 竜王町オープンデータマップ データセット設定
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
    "id": "8fa5ddff-811e-48a0-99b6-cfd180a1ed16",
    "name": "塗分け用ポリゴンデータ",
    "size": 51576,
    "url": "https://data.bodik.jp/dataset/aa0a61c1-3605-41d3-bb5a-c3191f39cc84/resource/8fa5ddff-811e-48a0-99b6-cfd180a1ed16/download/253847_shiga_ryuoh.geojson"
   }
  ]
 }
};
