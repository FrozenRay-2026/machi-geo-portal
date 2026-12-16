/* 読谷村オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 読谷村オープンデータマップ データセット設定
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
    "id": "45701068-4fa5-422a-af9e-3dc0a7964cb1",
    "name": "塗分け用ポリゴンデータ",
    "size": 421370,
    "url": "https://data.bodik.jp/dataset/7619fa7a-8814-4034-8784-48a6fd5f6e0c/resource/45701068-4fa5-422a-af9e-3dc0a7964cb1/download/473243okinawayomitan.geojson"
   }
  ]
 }
};
