/* 福岡市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 福岡市オープンデータマップ データセット設定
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
    "id": "adb99f3e-231a-4de0-90f4-8f264055b5cc",
    "name": "塗分け用ポリゴンデータ",
    "size": 4723207,
    "url": "https://data.bodik.jp/ja/dataset/f01d9982-d11d-48e0-baa4-0f038a2e20d4/resource/adb99f3e-231a-4de0-90f4-8f264055b5cc/download/401307_fukuoka_fukuoka.geojson"
   }
  ]
 }
};
