/* 行橋市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 行橋市オープンデータマップ データセット設定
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
    "id": "93a97fb7-3f31-4d7a-bd43-7a6e345c69f8",
    "name": "塗分け用ポリゴンデータ",
    "size": 737077,
    "url": "https://data.bodik.jp/dataset/df255e0d-c726-47e1-bce4-afe74828d728/resource/93a97fb7-3f31-4d7a-bd43-7a6e345c69f8/download/402133fukuokayukuhashi.geojson"
   }
  ]
 }
};
