/* 交野市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 交野市オープンデータマップ データセット設定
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
    "id": "146404a2-17d9-4cb4-87a1-41abfb6bb629",
    "name": "塗分け用ポリゴンデータ（交野市）",
    "size": 149018,
    "url": "https://data.bodik.jp/dataset/c6b41f98-f76a-4314-a2a3-e37e6a82862b/resource/146404a2-17d9-4cb4-87a1-41abfb6bb629/download/mappolygon_katano-shi.geojson"
   }
  ]
 }
};
