/* 大木町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大木町オープンデータマップ データセット設定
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
    "id": "8c2fc22d-943b-480b-8af1-7eb5cb4a0539",
    "name": "ポリゴン",
    "size": 178418,
    "url": "https://data.bodik.jp/dataset/6078a411-8ed1-460e-a5dd-974018fe06c6/resource/8c2fc22d-943b-480b-8af1-7eb5cb4a0539/download/405221fukuokaooki.geojson"
   }
  ]
 }
};
