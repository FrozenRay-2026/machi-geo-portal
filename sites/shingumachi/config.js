/* 新宮町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 新宮町オープンデータマップ データセット設定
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
    "id": "32fe6f54-8419-4adf-9a1f-5540626f7d2e",
    "name": "塗分け用ポリゴンデータ",
    "size": 323511,
    "url": "https://data.bodik.jp/dataset/f907e93d-d53e-471e-bc34-e4f19b84a36b/resource/32fe6f54-8419-4adf-9a1f-5540626f7d2e/download/403458fukuokashingu.geojson"
   }
  ]
 }
};
