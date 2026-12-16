/* 南島原市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 南島原市オープンデータマップ データセット設定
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
    "id": "1b483cf3-8d75-47b5-9cc5-74e1546bc857",
    "name": "塗分け用ポリゴンデータ",
    "size": 2115366,
    "url": "https://data.bodik.jp/ja/dataset/179c9ca4-2177-4b56-bc2b-918f8086eab3/resource/1b483cf3-8d75-47b5-9cc5-74e1546bc857/download/422142_nagasaki_minamishimabara.geojson"
   }
  ]
 }
};
