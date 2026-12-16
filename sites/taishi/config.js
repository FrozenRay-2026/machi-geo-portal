/* 太子町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 太子町オープンデータマップ データセット設定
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
    "id": "4432b629-beba-425c-84a1-2575c6d44abd",
    "name": "塗分け用ポリゴンデータ（太子町）",
    "size": 38646,
    "url": "https://data.bodik.jp/ja/dataset/82b80532-1c94-428a-b053-4e5e2e8d92f6/resource/4432b629-beba-425c-84a1-2575c6d44abd/download/mappolygon_taishi-cho.geojson"
   }
  ]
 }
};
