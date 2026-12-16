/* 紀北町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 紀北町オープンデータマップ データセット設定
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
    "id": "90686a35-8929-4596-9d9c-6b972d406f9b",
    "name": "塗分け用ポリゴンデータ",
    "size": 178629,
    "url": "https://data.bodik.jp/dataset/acf42953-7fdf-4b29-aeb1-e87f135005a3/resource/90686a35-8929-4596-9d9c-6b972d406f9b/download/245437_mie_kihoku.geojson"
   }
  ]
 }
};
