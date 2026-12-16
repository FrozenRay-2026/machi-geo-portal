/* 中間市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 中間市オープンデータマップ データセット設定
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
    "id": "bf32274c-3e1b-466d-a499-7263118cf995",
    "name": "塗分け用ポリゴンデータ",
    "size": 296743,
    "url": "https://data.bodik.jp/ja/dataset/43fcba6a-276b-4243-a172-cd33982e29ee/resource/bf32274c-3e1b-466d-a499-7263118cf995/download/402150fukuokanakama.geojson"
   }
  ]
 }
};
