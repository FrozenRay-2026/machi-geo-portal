/* 知名町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 知名町オープンデータマップ データセット設定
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
    "id": "965f95fa-0101-4d44-845e-b8cabec81547",
    "name": "塗分け用ポリゴンデータ",
    "size": 510552,
    "url": "https://data.bodik.jp/ja/dataset/eea49a86-8d44-4f57-a9ac-cb846c4df5c9/resource/965f95fa-0101-4d44-845e-b8cabec81547/download/465348_kagoshima_china.geojson"
   }
  ]
 }
};
