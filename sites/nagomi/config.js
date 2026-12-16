/* 和水町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 和水町オープンデータマップ データセット設定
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
    "id": "df294cf6-f8bf-465b-a203-fec2b39d3d1e",
    "name": "塗分け用ポリゴンデータ",
    "size": 585016,
    "url": "https://data.bodik.jp/ja/dataset/309dc112-14ff-45ce-b974-749fb7a7ea43/resource/df294cf6-f8bf-465b-a203-fec2b39d3d1e/download/433691_kumamoto_nagomi.geojson"
   }
  ]
 }
};
