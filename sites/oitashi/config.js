/* 大分市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大分市オープンデータマップ データセット設定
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
    "id": "d56716e4-58b9-4751-8619-4fb98b150cea",
    "name": "塗分け用ポリゴンデータ",
    "size": 3939270,
    "url": "https://data.bodik.jp/ja/dataset/ba560cd8-e208-4315-bca2-bc138633052c/resource/d56716e4-58b9-4751-8619-4fb98b150cea/download/442011oitaoita.geojson"
   }
  ]
 }
};
