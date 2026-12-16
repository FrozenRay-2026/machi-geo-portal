/* 氷見市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 氷見市オープンデータマップ データセット設定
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
    "id": "14665d46-f081-43f9-aa1e-ad15ba509d0e",
    "name": "塗分け用ポリゴンデータ",
    "size": 314263,
    "url": "https://data.bodik.jp/ja/dataset/70daa160-0b22-429a-a454-f0db3350badc/resource/14665d46-f081-43f9-aa1e-ad15ba509d0e/download/162051_toyama_himi.geojson"
   }
  ]
 }
};
