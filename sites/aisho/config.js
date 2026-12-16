/* 愛荘町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 愛荘町オープンデータマップ データセット設定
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
    "id": "b35844e4-f0bd-4a8e-a61c-8989b15ef94f",
    "name": "塗分け用ポリゴンデータ",
    "size": 74238,
    "url": "https://data.bodik.jp/dataset/8dd5685f-5d19-4354-b8f9-48428c80c889/resource/b35844e4-f0bd-4a8e-a61c-8989b15ef94f/download/254258_shiga_aisho.geojson"
   }
  ]
 }
};
