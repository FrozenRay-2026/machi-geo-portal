/* 東彼杵町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 東彼杵町オープンデータマップ データセット設定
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
    "id": "a5f979c6-3658-49e4-ba17-585a48f6c240",
    "name": "塗分け用ポリゴンデータ",
    "size": 494964,
    "url": "https://data.bodik.jp/dataset/69c0e89d-4ba6-435c-bf2e-68f9d1cbf84e/resource/a5f979c6-3658-49e4-ba17-585a48f6c240/download/423211nagasakihigashisonogi.geojson"
   }
  ]
 }
};
