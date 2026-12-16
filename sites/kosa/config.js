/* 甲佐町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 甲佐町オープンデータマップ データセット設定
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
    "id": "c874d68a-cb40-4420-9e5b-de452cfb801c",
    "name": "塗分け用ポリゴンデータ",
    "size": 232096,
    "url": "https://data.bodik.jp/ja/dataset/d054ecd5-ff64-4107-9afa-d01706abd787/resource/c874d68a-cb40-4420-9e5b-de452cfb801c/download/434442_kumamoto_kosa.geojson"
   }
  ]
 }
};
