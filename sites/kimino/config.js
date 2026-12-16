/* 紀美野町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 紀美野町オープンデータマップ データセット設定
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
    "id": "3646a2d4-dfc3-4461-a4db-3179cf74e8f5",
    "name": "塗分け用ポリゴンデータ",
    "size": 197331,
    "url": "https://data.bodik.jp/dataset/d27eeda4-e456-4ad6-90fb-20b47f080c1f/resource/3646a2d4-dfc3-4461-a4db-3179cf74e8f5/download/303046_wakayama_kimino.geojson"
   }
  ]
 }
};
