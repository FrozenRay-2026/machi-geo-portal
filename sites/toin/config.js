/* 東員町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 東員町オープンデータマップ データセット設定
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
    "id": "3ecac0f4-c448-4bcb-875b-889aa0bffd05",
    "name": "塗分け用ポリゴンデータ",
    "size": 40652,
    "url": "https://data.bodik.jp/ja/dataset/f8491673-1aee-4a8f-a00f-f47d22a9ea67/resource/3ecac0f4-c448-4bcb-875b-889aa0bffd05/download/243248_mie_toin.geojson"
   }
  ]
 }
};
