/* 上毛町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 上毛町オープンデータマップ データセット設定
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
    "id": "953474c7-8083-42aa-9bd7-76857b90bac3",
    "name": "塗分け用ポリゴンデータ",
    "size": 225234,
    "url": "https://data.bodik.jp/ja/dataset/d372374c-f053-4136-ba47-409406015cf2/resource/953474c7-8083-42aa-9bd7-76857b90bac3/download/406465_fukuoka_koge.geojson"
   }
  ]
 }
};
