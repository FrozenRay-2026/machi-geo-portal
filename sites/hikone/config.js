/* 彦根市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 彦根市オープンデータマップ データセット設定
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
    "id": "cfd762d3-1369-4593-bccd-df0129665e5d",
    "name": "塗分け用ポリゴンデータ",
    "size": 348071,
    "url": "https://data.bodik.jp/ja/dataset/982ebb1e-b154-4adc-9091-9c53e934bd3c/resource/cfd762d3-1369-4593-bccd-df0129665e5d/download/252026_shiga_hikone.geojson"
   }
  ]
 }
};
