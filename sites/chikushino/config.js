/* 筑紫野市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 筑紫野市オープンデータマップ データセット設定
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
    "id": "f9899a16-415d-4ef8-b7e0-103ac31cebcc",
    "name": "塗分け用ポリゴンデータ",
    "size": 1300737,
    "url": "https://data.bodik.jp/ja/dataset/1ea71600-6b09-4911-be07-7e3e3a4da0a8/resource/f9899a16-415d-4ef8-b7e0-103ac31cebcc/download/402176fukuokachikushino.geojson"
   }
  ]
 }
};
