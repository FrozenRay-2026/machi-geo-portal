/* 西都市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 西都市オープンデータマップ データセット設定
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
    "id": "fe3daccb-7f1d-422a-952c-eb320705af6d",
    "name": "塗分け用ポリゴンデータ",
    "size": 578071,
    "url": "https://data.bodik.jp/ja/dataset/a216c1c4-73f8-4818-afe3-c036a2a0a976/resource/fe3daccb-7f1d-422a-952c-eb320705af6d/download/452084miyazakisaito.geojson"
   }
  ]
 }
};
