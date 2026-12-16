/* 佐賀市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 佐賀市オープンデータマップ データセット設定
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
    "id": "726f5b1e-3c4d-4157-b5d8-0504107ac4cf",
    "name": "ポリゴン",
    "size": 2327645,
    "url": "https://data.bodik.jp/dataset/6d244eea-dfac-46f7-bdae-12c5427cb998/resource/726f5b1e-3c4d-4157-b5d8-0504107ac4cf/download/412015sagasaga.geojson"
   }
  ]
 }
};
