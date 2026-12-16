/* 津久見市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 津久見市オープンデータマップ データセット設定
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
    "id": "82f414fa-1881-429d-a625-b24e8cb5ec0e",
    "name": "塗分け用ポリゴンデータ",
    "size": 897082,
    "url": "https://data.bodik.jp/dataset/44941a74-6b4e-484c-b996-775c82146bac/resource/82f414fa-1881-429d-a625-b24e8cb5ec0e/download/442071oitatsukumi.geojson"
   }
  ]
 }
};
