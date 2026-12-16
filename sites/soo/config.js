/* 曽於市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 曽於市オープンデータマップ データセット設定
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
    "id": "a70f2fe8-2118-4324-91d6-16b87b48a672",
    "name": "塗分け用ポリゴンデータ",
    "size": 817241,
    "url": "https://data.bodik.jp/dataset/0372f9ee-745a-4e28-8071-8984f1338af4/resource/a70f2fe8-2118-4324-91d6-16b87b48a672/download/462179kagoshimasoo.geojson"
   }
  ]
 }
};
