/* 長崎市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 長崎市オープンデータマップ データセット設定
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
    "id": "26dc00bb-a78f-494f-af42-ca39f0f7905a",
    "name": "塗分け用ポリゴンデータ",
    "size": 6887968,
    "url": "https://data.bodik.jp/ja/dataset/8385e21d-433c-4d62-a27f-9cd26fbb35f9/resource/26dc00bb-a78f-494f-af42-ca39f0f7905a/download/422011nagasakinagasaki.geojson"
   }
  ]
 }
};
