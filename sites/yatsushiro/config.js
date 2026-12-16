/* 八代市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 八代市オープンデータマップ データセット設定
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
    "id": "9e076e14-0d54-42ea-8def-5a1eb450efe2",
    "name": "塗分け用ポリゴンデータ",
    "size": 1815236,
    "url": "https://data.bodik.jp/ja/dataset/f9f84885-a0e3-45ec-b2b9-c86eb20a0830/resource/9e076e14-0d54-42ea-8def-5a1eb450efe2/download/432024_kumamoto_yatsushiro.geojson"
   }
  ]
 }
};
