/* 香美町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 香美町オープンデータマップ データセット設定
   2026-12-16にBODIKカタログAPIと各GeoJSONの実測（サイズ・件数・属性）から生成。
   label: ポップアップ見出しに使う属性
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類（内容を見て手作業で割り当て）
   url: カタログ上の実URL。実行時に同一オリジンの中継（/proxy/data）経由で取得する。 */
window.DATASET_CONFIG = {
 "オープンデータマップ用データセット": {
  "kind": "facility",
  "group": "まちづくり",
  "label": "MOJI",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "81aa2c5d-fe49-4f5c-be4c-c71b6466e148",
    "name": "塗分け用ポリゴンデータ",
    "size": 364253,
    "url": "https://data.bodik.jp/dataset/4207e693-42bb-4c31-bde0-d97be9ffb93a/resource/81aa2c5d-fe49-4f5c-be4c-c71b6466e148/download/285854_hyogo_kami.geojson"
   }
  ]
 },
 "香美町_洪水浸水想定": {
  "kind": "facility",
  "group": "防災・安全",
  "label": "河川名",
  "category": "浸水深度",
  "baseColor": "#D55E00",
  "resources": [
   {
    "id": "c6fe890e-18e8-4ef1-88ad-c5aec4b07f2d",
    "name": "香美町_洪水浸水想定区域図",
    "size": 781626,
    "url": "https://data.bodik.jp/ja/dataset/edd33820-f4d3-4664-baa0-310af6ea2afd/resource/c6fe890e-18e8-4ef1-88ad-c5aec4b07f2d/download/kami_kouzuishinsui_kuikizu.geojson"
   }
  ]
 }
};
