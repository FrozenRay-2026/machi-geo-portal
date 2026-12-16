/* 門川町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 門川町オープンデータマップ データセット設定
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
    "id": "90532a4c-4b4e-4b0c-9daf-dd4833863829",
    "name": "塗分け用ポリゴンデータ",
    "size": 263893,
    "url": "https://data.bodik.jp/dataset/e79ca3d8-ac0f-4601-b602-e2a6c5a08749/resource/90532a4c-4b4e-4b0c-9daf-dd4833863829/download/454214miyazakikadogawa.geojson"
   }
  ]
 }
};
