/* 大川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 大川市オープンデータマップ データセット設定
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
    "id": "5b17299a-e740-4339-b026-96e52151220f",
    "name": "ポリゴン",
    "size": 355937,
    "url": "https://data.bodik.jp/ja/dataset/fdf94ce6-b86c-4faa-81fe-815d455e7be8/resource/5b17299a-e740-4339-b026-96e52151220f/download/402125fukuokaokawa.geojson"
   }
  ]
 }
};
