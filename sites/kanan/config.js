/* 河南町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 河南町オープンデータマップ データセット設定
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
    "id": "14a7e773-65b5-4ae9-8959-6f66a4eff5a7",
    "name": "塗分け用ポリゴンデータ（河南町）",
    "size": 107941,
    "url": "https://data.bodik.jp/dataset/fd909ba5-895e-4492-8ea4-28e619a3963e/resource/14a7e773-65b5-4ae9-8959-6f66a4eff5a7/download/mappolygon_kanan-cho.geojson"
   }
  ]
 }
};
