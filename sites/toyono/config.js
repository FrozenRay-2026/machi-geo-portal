/* 豊能町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 豊能町オープンデータマップ データセット設定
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
    "id": "26b20fd2-1bb1-40c5-b5f9-eddfe3ec9b35",
    "name": "塗分け用ポリゴンデータ（豊能町）",
    "size": 75035,
    "url": "https://data.bodik.jp/ja/dataset/1c3fac61-ab96-4a3f-8f57-435777f54f9d/resource/26b20fd2-1bb1-40c5-b5f9-eddfe3ec9b35/download/mappolygon_toyono-cho.geojson"
   }
  ]
 }
};
