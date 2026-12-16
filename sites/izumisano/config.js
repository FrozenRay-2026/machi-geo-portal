/* 泉佐野市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 泉佐野市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "【大阪府泉佐野市】男女別人口総数及び世帯総数": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "f6b97974-26dd-47d5-a187-350956832c3c",
    "name": "塗分け用ポリゴンデータ（泉佐野市）",
    "size": 171661,
    "url": "https://data.bodik.jp/ja/dataset/25957c2f-6512-49d4-9d1c-63c608ec6b82/resource/f6b97974-26dd-47d5-a187-350956832c3c/download/mappolygon_izumisano-shi.geojson"
   }
  ]
 }
};
