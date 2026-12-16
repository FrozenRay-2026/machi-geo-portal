/* 京丹波町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 京丹波町オープンデータマップ データセット設定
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
    "id": "048e1204-fa7f-407c-a468-9fb0d56edfa1",
    "name": "塗分け用ポリゴンデータ",
    "size": 290719,
    "url": "https://data.bodik.jp/ja/dataset/27814163-70ee-42f2-b77f-784538fadf51/resource/048e1204-fa7f-407c-a468-9fb0d56edfa1/download/264075_kyoto_kyotamba.geojson"
   }
  ]
 }
};
