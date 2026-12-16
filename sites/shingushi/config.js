/* 新宮市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 新宮市オープンデータマップ データセット設定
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
    "id": "1e3be24f-2c58-4a6d-8976-db80581db5b9",
    "name": "塗分け用ポリゴンデータ",
    "size": 229343,
    "url": "https://data.bodik.jp/ja/dataset/81078aa7-6bb7-413b-803e-f9db20ef4ac9/resource/1e3be24f-2c58-4a6d-8976-db80581db5b9/download/302074_wakayama_shingucity.geojson"
   }
  ]
 }
};
