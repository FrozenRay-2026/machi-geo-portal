/* 精華町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 精華町オープンデータマップ データセット設定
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
    "id": "b048b37d-6692-4503-b300-deb9c90f09f3",
    "name": "塗分け用ポリゴンデータ",
    "size": 246937,
    "url": "https://data.bodik.jp/ja/dataset/e3612701-f269-4d73-b10b-7123efa50281/resource/b048b37d-6692-4503-b300-deb9c90f09f3/download/263664_kyoto_seika.geojson"
   }
  ]
 }
};
