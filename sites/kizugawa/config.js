/* 木津川市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 木津川市オープンデータマップ データセット設定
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
    "id": "904b5111-a885-4b02-9e59-0276353a7852",
    "name": "塗分け用ポリゴンデータ",
    "size": 411950,
    "url": "https://data.bodik.jp/dataset/a1dd2949-1ece-4237-a5e7-d7fb8b873469/resource/904b5111-a885-4b02-9e59-0276353a7852/download/262145_kyoto_kizugawa.geojson"
   }
  ]
 }
};
