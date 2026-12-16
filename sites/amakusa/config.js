/* 天草市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 天草市オープンデータマップ データセット設定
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
    "id": "52860065-3660-419c-b1a6-8593f25a1ef8",
    "name": "塗分け用ポリゴンデータ",
    "size": 5850642,
    "url": "https://data.bodik.jp/ja/dataset/7fae83d1-8811-40f4-bbfb-2a08032b62d7/resource/52860065-3660-419c-b1a6-8593f25a1ef8/download/432156_kumamoto_amakusa.geojson"
   }
  ]
 }
};
