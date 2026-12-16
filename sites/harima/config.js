/* 播磨町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 播磨町オープンデータマップ データセット設定
   2026-12-16に姫路圏域CKAN APIと各GeoJSONの実測（サイズ・件数・属性・bbox）から生成。
   label: ポップアップ見出しに使う属性（配列の場合は最初に値があるもの）
   category: カテゴリ色分けに使う属性。nullは単色（baseColor）
   group: 一覧のカテゴリ分類
   resources[].format: カタログ上の形式（GeoJSON / SHAPE / SHP等。地図形式判定に使う）
   url: カタログ上の実URL。 */
window.DATASET_CONFIG = {
 "【播磨町】幼稚園・こども園（町立）": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#E69F00",
  "resources": [
   {
    "id": "ec495ac4-707c-4a7e-a0cc-5fd1e1588a81",
    "name": "幼稚園",
    "format": "GEOJSON",
    "size": 1458,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/7ba35480-e2b8-4d95-a32b-126f8f17eaab/resource/ec495ac4-707c-4a7e-a0cc-5fd1e1588a81/download/.geojson"
   }
  ]
 },
 "【播磨町】学校（町立）": {
  "kind": "facility",
  "group": "子育て・教育",
  "label": "名称",
  "category": null,
  "baseColor": "#56B4E9",
  "resources": [
   {
    "id": "b067ea46-04b2-42a0-9641-d946e1697db6",
    "name": "小学校",
    "format": "GEOJSON",
    "size": 1890,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/0382a8f3-3e24-45b2-ad30-869acb8d6bf3/resource/b067ea46-04b2-42a0-9641-d946e1697db6/download/.geojson"
   },
   {
    "id": "f29dd887-bcce-4082-b9b3-f2796964c67a",
    "name": "中学校",
    "format": "GEOJSON",
    "size": 1035,
    "url": "https://city.himeji.gkan.jp/gkan/dataset/0382a8f3-3e24-45b2-ad30-869acb8d6bf3/resource/f29dd887-bcce-4082-b9b3-f2796964c67a/download/.geojson"
   }
  ]
 }
};
