/* 三郷町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 三郷町オープンデータマップ データセット設定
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
    "id": "90e290bd-024e-4850-926a-c0855d3a0077",
    "name": "塗分け用ポリゴンデータ",
    "size": 71386,
    "url": "https://data.bodik.jp/ja/dataset/534216ee-2f0d-46b9-ab35-edac7fb639de/resource/90e290bd-024e-4850-926a-c0855d3a0077/download/293431_nara_sango.geojson"
   }
  ]
 }
};
