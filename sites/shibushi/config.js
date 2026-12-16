/* 志布志市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 志布志市オープンデータマップ データセット設定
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
    "id": "aeb38e11-9d46-41f4-90ac-1a29b6c824d2",
    "name": "塗分け用ポリゴンデータ",
    "size": 489181,
    "url": "https://data.bodik.jp/ja/dataset/44193ee7-7d2f-4c45-a6b7-3281805353e0/resource/aeb38e11-9d46-41f4-90ac-1a29b6c824d2/download/462217kagoshimashibushi.geojson"
   }
  ]
 }
};
