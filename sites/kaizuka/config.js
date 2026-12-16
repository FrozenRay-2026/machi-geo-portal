/* 貝塚市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 貝塚市オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIとGeoJSONの実測（サイズ・件数・属性・bbox）から自動生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   url: カタログ上の実URL。実行時に同一オリジンの中継（proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "男女別人口総数及び世帯総数（平成27年国勢調査）": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#0072B2",
  "resources": [
   {
    "id": "d74ff2f6-8239-46c4-9a83-5167aa793ece",
    "name": "塗分け用ポリゴンデータ（貝塚市）",
    "size": 165082,
    "url": "https://data.bodik.jp/dataset/1dcea402-9927-4d2a-8d4a-d8fd3e27ea36/resource/d74ff2f6-8239-46c4-9a83-5167aa793ece/download/mappolygon_kaizuka-shi.geojson"
   }
  ]
 }
};
