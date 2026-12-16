/* えびの市オープンデータマップ  Copyright (C) 2026 chaton.rw
   SPDX-License-Identifier: GPL-3.0-or-later  (see LICENSE) */
/* えびの市オープンデータマップ データセット設定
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
    "id": "542532e6-146b-456d-be15-78e419c65f06",
    "name": "塗分け用ポリゴンデータ",
    "size": 814986,
    "url": "https://data.bodik.jp/ja/dataset/d1c65902-dd2e-4227-8080-45419e7d19bd/resource/542532e6-146b-456d-be15-78e419c65f06/download/452092miyazakiebino.geojson"
   }
  ]
 }
};
