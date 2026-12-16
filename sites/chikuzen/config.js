/* 筑前町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 筑前町オープンデータマップ データセット設定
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
    "id": "6d4e3b7f-1b39-41fe-ade6-7f39805a6a40",
    "name": "塗分け用ポリゴンデータ",
    "size": 463664,
    "url": "https://data.bodik.jp/ja/dataset/36946745-2453-4cf4-b416-9df3324fc7f6/resource/6d4e3b7f-1b39-41fe-ade6-7f39805a6a40/download/404471_fukuoka_chikuzen.geojson"
   }
  ]
 }
};
