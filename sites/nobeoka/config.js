/* 延岡市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 延岡市オープンデータマップ データセット設定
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
    "id": "6a12b658-da0f-41f8-8d80-3767403b3778",
    "name": "塗分け用ポリゴンデータ",
    "size": 2484077,
    "url": "https://data.bodik.jp/dataset/b8a1117b-b64d-4d37-a0ac-b2055141fdb5/resource/6a12b658-da0f-41f8-8d80-3767403b3778/download/452033miyazakinobeoka.geojson"
   }
  ]
 }
};
