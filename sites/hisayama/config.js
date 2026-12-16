/* 久山町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 久山町オープンデータマップ データセット設定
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
    "id": "833795e5-72e9-4d9b-9ec4-eb131bfbf5db",
    "name": "塗分け用ポリゴンデータ",
    "size": 161080,
    "url": "https://data.bodik.jp/ja/dataset/f9c2dec6-7cc6-4b82-a539-6f59ae184d4e/resource/833795e5-72e9-4d9b-9ec4-eb131bfbf5db/download/403482fukuokahisayama.geojson"
   }
  ]
 }
};
