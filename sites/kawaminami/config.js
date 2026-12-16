/* 川南町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 川南町オープンデータマップ データセット設定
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
    "id": "0fbf213f-0826-46d6-a13a-20669e0dd72c",
    "name": "塗分け用ポリゴンデータ",
    "size": 134332,
    "url": "https://data.bodik.jp/ja/dataset/0c75bf9d-5204-4192-b32b-16d5586d5bf1/resource/0fbf213f-0826-46d6-a13a-20669e0dd72c/download/454052miyazakikawaminami.geojson"
   }
  ]
 }
};
