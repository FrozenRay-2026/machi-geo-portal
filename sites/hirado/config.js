/* 平戸市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 平戸市オープンデータマップ データセット設定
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
    "id": "7beedc11-58c1-4ce7-8e30-74d12ba448ae",
    "name": "塗分け用ポリゴンデータ",
    "size": 4407787,
    "url": "https://data.bodik.jp/ja/dataset/7131f3d7-838b-40ec-bcf3-dedd7ed1e677/resource/7beedc11-58c1-4ce7-8e30-74d12ba448ae/download/422070nagasakihirado.geojson"
   }
  ]
 }
};
