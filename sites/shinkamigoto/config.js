/* 新上五島町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 新上五島町オープンデータマップ データセット設定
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
    "id": "a9f596f9-bd63-4271-851b-0b8053c2d2f1",
    "name": "塗分け用ポリゴンデータ",
    "size": 8215964,
    "url": "https://data.bodik.jp/ja/dataset/8c6847c1-b2fb-4e9e-b9ef-6b26691a6017/resource/a9f596f9-bd63-4271-851b-0b8053c2d2f1/download/424111nagasakishinkamigoto.geojson"
   }
  ]
 }
};
