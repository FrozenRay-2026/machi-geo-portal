/* 五ヶ瀬町オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* 五ヶ瀬町オープンデータマップ データセット設定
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
    "id": "92f02600-df86-48ae-9095-4ffccbf57d0c",
    "name": "塗分け用ポリゴンデータ",
    "size": 430207,
    "url": "https://data.bodik.jp/dataset/7bc1aef3-afa0-4009-abc7-4f5397236498/resource/92f02600-df86-48ae-9095-4ffccbf57d0c/download/454435miyazakigokase.geojson"
   }
  ]
 }
};
