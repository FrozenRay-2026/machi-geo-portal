/* 高千穂町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 高千穂町オープンデータマップ データセット設定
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
    "id": "94bc9aa2-d1b8-45d6-b00d-a5ac90329459",
    "name": "塗分け用ポリゴンデータ",
    "size": 188156,
    "url": "https://data.bodik.jp/dataset/4e5d0ace-b042-489a-832b-c9afc35e4a0b/resource/94bc9aa2-d1b8-45d6-b00d-a5ac90329459/download/454419miyazakitakachiho.geojson"
   }
  ]
 }
};
